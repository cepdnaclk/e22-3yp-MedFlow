"""Enable TimescaleDB and migrate telemetry storage.

Revision ID: 20261221_0001
Revises:
Create Date: 2026-12-21
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy import inspect, text


revision = "20261221_0001"
down_revision = None
branch_labels = None
depends_on = None


def _tables(bind):
    return set(inspect(bind).get_table_names())


def _columns(bind, table_name):
    return {column["name"]: column for column in inspect(bind).get_columns(table_name)}


def _create_devices():
    op.create_table(
        "devices",
        sa.Column("id", sa.String(), nullable=False),
        sa.Column("name", sa.String(), nullable=False, server_default="Smart Infusion Pump"),
        sa.Column("firmware_version", sa.String(), nullable=True, server_default="1.0.0"),
        sa.Column("status", sa.String(), nullable=True, server_default="OFFLINE"),
        sa.Column("registered_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.Column("last_seen", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.PrimaryKeyConstraint("id", name="pk_devices"),
    )


def _create_telemetry():
    op.create_table(
        "telemetry_records",
        sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
        sa.Column("device_id", sa.String(), nullable=False),
        sa.Column("timestamp", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.Column("state", sa.String(), nullable=False),
        sa.Column("flow_ml_min", sa.Float(), nullable=False, server_default="0"),
        sa.Column("delivered_ml", sa.Float(), nullable=False, server_default="0"),
        sa.Column("pos_cm", sa.Float(), nullable=False, server_default="0"),
        sa.Column("load_g", sa.Float(), nullable=False, server_default="0"),
        sa.Column("battery_mv", sa.Integer(), nullable=True),
        sa.ForeignKeyConstraint(["device_id"], ["devices.id"], name="fk_telemetry_device"),
        sa.PrimaryKeyConstraint("timestamp", "id", name="pk_telemetry_timestamp_id"),
    )


def _create_alarms():
    op.create_table(
        "alarm_records",
        sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
        sa.Column("device_id", sa.String(), nullable=False),
        sa.Column("timestamp", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.Column("alarm_type", sa.String(), nullable=False),
        sa.Column("severity", sa.String(), nullable=True, server_default="CRITICAL"),
        sa.Column("force_grams", sa.Float(), nullable=True),
        sa.Column("message", sa.String(), nullable=False),
        sa.Column("resolved", sa.Boolean(), nullable=True, server_default=sa.false()),
        sa.ForeignKeyConstraint(["device_id"], ["devices.id"], name="fk_alarm_device"),
        sa.PrimaryKeyConstraint("id", name="pk_alarm_records"),
    )
    op.create_index("ix_alarm_records_device_id", "alarm_records", ["device_id"])
    op.create_index("ix_alarm_records_timestamp", "alarm_records", ["timestamp"])


def _ensure_utc_timestamp(bind, table_name, column_name):
    column = _columns(bind, table_name)[column_name]
    fallback = (
        "CURRENT_TIMESTAMP AT TIME ZONE 'UTC'"
        if not getattr(column["type"], "timezone", False)
        else "CURRENT_TIMESTAMP"
    )
    op.execute(
        text(
            f'UPDATE "{table_name}" SET "{column_name}" = '
            f'COALESCE("{column_name}", {fallback}) '
            f'WHERE "{column_name}" IS NULL'
        )
    )
    if not getattr(column["type"], "timezone", False):
        op.alter_column(
            table_name,
            column_name,
            existing_type=column["type"],
            type_=sa.DateTime(timezone=True),
            nullable=False,
            postgresql_using=f'"{column_name}" AT TIME ZONE \'UTC\'',
        )
    else:
        op.alter_column(table_name, column_name, existing_type=column["type"], nullable=False)


def _ensure_legacy_telemetry_columns(bind):
    columns = _columns(bind, "telemetry_records")
    renamed_from_distance = False
    renamed_from_flow = False

    if "load_g" not in columns:
        if "force_grams" in columns:
            op.alter_column("telemetry_records", "force_grams", new_column_name="load_g")
        else:
            op.add_column(
                "telemetry_records",
                sa.Column("load_g", sa.Float(), nullable=False, server_default="0"),
            )

    columns = _columns(bind, "telemetry_records")
    if "pos_cm" not in columns:
        if "distance_mm" in columns:
            op.alter_column("telemetry_records", "distance_mm", new_column_name="pos_cm")
            renamed_from_distance = True
        else:
            op.add_column(
                "telemetry_records",
                sa.Column("pos_cm", sa.Float(), nullable=False, server_default="0"),
            )

    columns = _columns(bind, "telemetry_records")
    if "flow_ml_min" not in columns:
        if "flow_rate_ml_h" in columns:
            op.alter_column("telemetry_records", "flow_rate_ml_h", new_column_name="flow_ml_min")
            renamed_from_flow = True
        else:
            op.add_column(
                "telemetry_records",
                sa.Column("flow_ml_min", sa.Float(), nullable=False, server_default="0"),
            )

    columns = _columns(bind, "telemetry_records")
    if "delivered_ml" not in columns:
        op.add_column(
            "telemetry_records",
            sa.Column("delivered_ml", sa.Float(), nullable=False, server_default="0"),
        )
    if "battery_mv" not in columns:
        op.add_column("telemetry_records", sa.Column("battery_mv", sa.Integer(), nullable=True))

    if renamed_from_distance:
        op.execute(text("UPDATE telemetry_records SET pos_cm = pos_cm / 10.0"))
    if renamed_from_flow:
        op.execute(text("UPDATE telemetry_records SET flow_ml_min = flow_ml_min / 60.0"))

    for column_name in ("load_g", "pos_cm", "flow_ml_min", "delivered_ml"):
        column = _columns(bind, "telemetry_records")[column_name]
        op.execute(
            text(
                f'UPDATE telemetry_records SET "{column_name}" = 0 '
                f'WHERE "{column_name}" IS NULL'
            )
        )
        op.alter_column(
            "telemetry_records",
            column_name,
            existing_type=column["type"],
            nullable=False,
        )


def upgrade():
    bind = op.get_bind()
    op.execute(text("CREATE EXTENSION IF NOT EXISTS timescaledb"))

    if "devices" not in _tables(bind):
        _create_devices()

    if "telemetry_records" not in _tables(bind):
        _create_telemetry()
    else:
        _ensure_legacy_telemetry_columns(bind)
        _ensure_utc_timestamp(bind, "telemetry_records", "timestamp")

        primary_key = inspect(bind).get_pk_constraint("telemetry_records")
        if primary_key.get("constrained_columns") != ["timestamp", "id"]:
            if primary_key.get("name"):
                op.drop_constraint(
                    primary_key["name"],
                    "telemetry_records",
                    type_="primary",
                )
            op.create_primary_key(
                "pk_telemetry_timestamp_id",
                "telemetry_records",
                ["timestamp", "id"],
            )

        foreign_keys = inspect(bind).get_foreign_keys("telemetry_records")
        has_device_foreign_key = any(
            key.get("constrained_columns") == ["device_id"]
            and key.get("referred_table") == "devices"
            for key in foreign_keys
        )
        if not has_device_foreign_key:
            op.create_foreign_key(
                "fk_telemetry_device",
                "telemetry_records",
                "devices",
                ["device_id"],
                ["id"],
            )

    if "alarm_records" not in _tables(bind):
        _create_alarms()
    else:
        _ensure_utc_timestamp(bind, "alarm_records", "timestamp")

    if "devices" in _tables(bind):
        _ensure_utc_timestamp(bind, "devices", "registered_at")
        _ensure_utc_timestamp(bind, "devices", "last_seen")

    indexes = {index["name"] for index in inspect(bind).get_indexes("telemetry_records")}
    if "idx_device_timestamp" not in indexes:
        op.create_index(
            "idx_device_timestamp",
            "telemetry_records",
            ["device_id", "timestamp"],
        )

    op.execute(
        text(
            "SELECT create_hypertable("
            "'public.telemetry_records', 'timestamp', "
            "if_not_exists => TRUE, migrate_data => TRUE)"
        )
    )


def downgrade():
    raise RuntimeError(
        "The telemetry hypertable migration is intentionally forward-only; "
        "restore a pre-migration backup to reverse it without data loss."
    )
