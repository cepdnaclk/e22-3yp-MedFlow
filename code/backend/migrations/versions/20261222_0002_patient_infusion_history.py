"""Add patients and patient-linked infusion history."""
from alembic import op
import sqlalchemy as sa


revision = "20261222_0002"
down_revision = "20261221_0001"
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        "patients",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("full_name", sa.String(length=200), nullable=False),
        sa.Column("patient_code", sa.String(length=100), nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
        sa.PrimaryKeyConstraint("id", name="pk_patients"),
        sa.UniqueConstraint("patient_code", name="uq_patients_patient_code"),
    )
    op.create_index("ix_patients_full_name", "patients", ["full_name"])

    op.create_table(
        "infusion_sessions",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("patient_id", sa.String(length=36), nullable=False),
        sa.Column("pump_id", sa.String(), nullable=False),
        sa.Column("medication_name", sa.String(length=200), nullable=False),
        sa.Column("flow_rate_ml_min", sa.Float(), nullable=False),
        sa.Column("target_volume_ml", sa.Float(), nullable=False),
        sa.Column("delivered_ml", sa.Float(), server_default="0", nullable=False),
        sa.Column("started_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("ended_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("duration_seconds", sa.Integer(), nullable=True),
        sa.Column("status", sa.String(length=20), server_default="running", nullable=False),
        sa.Column("notes", sa.Text(), nullable=True),
        sa.Column("operator_name", sa.String(length=200), nullable=True),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.CheckConstraint(
            "status IN ('running', 'completed', 'paused', 'stopped', 'alarmed')",
            name="ck_infusion_sessions_status",
        ),
        sa.CheckConstraint("flow_rate_ml_min > 0", name="ck_infusion_sessions_flow_rate"),
        sa.CheckConstraint("target_volume_ml > 0", name="ck_infusion_sessions_target_volume"),
        sa.CheckConstraint("delivered_ml >= 0", name="ck_infusion_sessions_delivered"),
        sa.ForeignKeyConstraint(["patient_id"], ["patients.id"], name="fk_infusion_sessions_patient"),
        sa.ForeignKeyConstraint(["pump_id"], ["devices.id"], name="fk_infusion_sessions_pump"),
        sa.PrimaryKeyConstraint("id", name="pk_infusion_sessions"),
    )
    op.create_index(
        "ix_infusion_sessions_patient_started",
        "infusion_sessions",
        ["patient_id", "started_at"],
    )
    op.create_index(
        "ix_infusion_sessions_pump_status",
        "infusion_sessions",
        ["pump_id", "status"],
    )
    op.create_index(
        "uq_infusion_sessions_active_pump",
        "infusion_sessions",
        ["pump_id"],
        unique=True,
        postgresql_where=sa.text("status IN ('running', 'paused')"),
    )


def downgrade():
    op.drop_index("uq_infusion_sessions_active_pump", table_name="infusion_sessions")
    op.drop_index("ix_infusion_sessions_pump_status", table_name="infusion_sessions")
    op.drop_index("ix_infusion_sessions_patient_started", table_name="infusion_sessions")
    op.drop_table("infusion_sessions")
    op.drop_index("ix_patients_full_name", table_name="patients")
    op.drop_table("patients")
