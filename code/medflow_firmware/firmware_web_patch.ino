// ============================================================
//  firmware_web_patch.ino  —  REFERENCE ONLY. ALREADY MERGED.
//  Everything here is integrated into medflow_firmware.ino.
//  DELETE THIS FILE from the sketch folder before compiling,
//  or Arduino IDE will throw duplicate function errors.
//  (A .txt copy is kept at firmware_web_patch.txt)
//
//  1. Add at the top of your .ino (after existing #includes):
//     #include "web_assets.h"
//
//  2. Replace your handleRoot() with the one below.
//
//  3. Add handleTelemetry() anywhere before setup().
//
//  4. In setup(), add the new route registrations shown below.
// ============================================================


// ── 1. ADD THIS INCLUDE at the top of your .ino ──────────────────────
// #include "web_assets.h"


// ── 2. REPLACE handleRoot() with this ────────────────────────────────
//    (delete the existing function that builds the HTML string)
#include "web_assets.h"

void handleRoot() {
  // Serve the full dashboard from PROGMEM — no string building needed.
  server.send_P(200, "text/html", INDEX_HTML);
}


// ── 3. ADD handleTelemetry() — new endpoint ───────────────────────────
//    Returns a small JSON snapshot that the dashboard polls at 1 Hz.
//    JSON keys must match exactly what web_assets.h JS expects:
//      state        — "PUSHING" | "PAUSED" | "READY" | "OVERLOAD" | "MAX LIMIT"
//      flow_ml_min  — current target flow rate (mL/min), 0 when not running
//      delivered_ml — cumulative volume delivered this run
//      pos_cm       — plunger position in cm (0 = home)
//      load_g       — load cell reading in grams (raw; dashboard converts to N)

void handleTelemetry() {
  // Build state string from firmware variables
  const char* stateStr;
  if (overloadTripped)       stateStr = "OVERLOAD";
  else if (strokeLimitReached) stateStr = "MAX LIMIT";
  else if (isRunning)        stateStr = "PUSHING";
  else if (stepsFromStart > 0) stateStr = "PAUSED";
  else                       stateStr = "READY";

  float posCm = ((float)stepsFromStart / getStepsPerMm()) / 10.0f;

  // Compose JSON manually (avoids pulling in ArduinoJson for a small payload)
  char buf[256];
  snprintf(buf, sizeof(buf),
    "{"
      "\"state\":\"%s\","
      "\"flow_ml_min\":%.2f,"
      "\"delivered_ml\":%.3f,"
      "\"pos_cm\":%.3f,"
      "\"load_g\":%.1f"
    "}",
    stateStr,
    isRunning ? targetFlowMlPerMin : 0.0f,
    deliveredMl,
    posCm,
    currentLoadG
  );

  // Allow cross-origin requests (useful when testing from a PC browser)
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.send(200, "application/json", buf);
}


// ── 4. ADD THESE LINES inside setup(), after the existing server.on() calls ──

/*
  server.on("/telemetry", handleTelemetry);   // <-- ADD THIS LINE
*/


// ── FULL setup() server block for reference (replace your existing block) ──
/*
  server.on("/",           handleRoot);         // now serves PROGMEM HTML
  server.on("/setflow",    handleSetFlow);
  server.on("/toggle",     handleToggle);
  server.on("/return",     handleReturn);
  server.on("/stop",       handleStop);
  server.on("/tare",       handleTare);
  server.on("/telemetry",  handleTelemetry);    // NEW — dashboard polls this
  server.begin();
*/

