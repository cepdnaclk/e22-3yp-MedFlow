// ============================================================
//  MedFlow — 50 mL Syringe Pump Firmware
//  ESP32 + ILI9341 TFT + HX711 Load Cell + 4x4 Keypad
//  Web dashboard served from PROGMEM (web_assets.h)
//  Dashboard: http://<ESP32_IP>  (same WiFi network)
// ============================================================

#include <WiFi.h>
#include <WebServer.h>
#include <PubSubClient.h>
#include <SPI.h>
#include <math.h>
#include <Adafruit_GFX.h>
#include <Adafruit_ILI9341.h>
#include <Keypad.h>
#include "HX711.h"
#include "web_assets.h"   // ← embedded dashboard HTML (PROGMEM)

// ==========================================
// WiFi & Mosquitto MQTT Credentials
// ==========================================
const char* ssid        = "Galaxy A34 5G 5783";
const char* password    = "sajith123";

// Unique ID for each ESP32 pump ("pump-01", "pump-02", etc.)
const char* PUMP_ID     = "pump-01";
// IP address of the PC/server running Mosquitto broker

const char* MQTT_BROKER = "10.103.93.60";
const int   MQTT_PORT   = 1883;

WebServer server(80);
WiFiClient espClient;
PubSubClient mqttClient(espClient);

// ── ILI9341 Display Pins ──────────────────────────────────────────────
#define TFT_DC     9
#define TFT_CS    10
#define TFT_MOSI  11
#define TFT_SCK   12
#define TFT_MISO  13
#define TFT_RST   -1

// ── HX711 Load Cell Pins ──────────────────────────────────────────────
#define HX711_DT   6
#define HX711_SCK  7

// ── TMC2208 Stepper Driver Pins ───────────────────────────────────────
#define STEP_PIN  15
#define DIR_PIN   17
#define EN_PIN    18

// ── Status Bulbs (LEDs) & Alarm Buzzer Pins ───────────────────────────
#define GREEN_LED_PIN  4    // Normal state bulb
#define RED_LED_PIN    5    // Emergency overload bulb
#define BUZZER_PIN     41   // Alarm buzzer

// ── 4x4 Matrix Keypad ─────────────────────────────────────────────────
const byte ROWS = 4;
const byte COLS = 4;
char keys[ROWS][COLS] = {
  {'1', '2', '3', 'A'},
  {'4', '5', '6', 'B'},
  {'7', '8', '9', 'C'},
  {'*', '0', '#', 'D'}
};
byte rowPins[ROWS] = {1, 2, 8, 14};
byte colPins[COLS] = {16, 21, 38, 42};
Keypad keypad = Keypad(makeKeymap(keys), rowPins, colPins, ROWS, COLS);

// ── Syringe & Mechanics Constants ─────────────────────────────────────
float SYRINGE_INNER_DIA_MM         = 28.2;
const float SCREW_LEAD_MM_PER_REV  = 2.66;      // 13.3 mm / 5 turns
const float MICROSTEPS_PER_REV     = 3200.0;
const float MAX_STROKE_CM          = 10.5;       // 105 mm max travel
const bool  PUSH_DIR_HIGH          = true;

// ── Flow Calibration ──────────────────────────────────────────────────
float FLOW_CALIBRATION_FACTOR = 4.166f;          // corrects for measured vs target

// ── Load Cell ─────────────────────────────────────────────────────────
float calibration_factor = 478.8;
float MAX_SAFE_LOAD_G    = 2039.0;               // ~20.0 N

// ── Step Timing Bounds (microseconds) ────────────────────────────────
const unsigned long MIN_STEP_INTERVAL_US  = 140;
const unsigned long FORWARD_RAMP_START_US = 2500;
const unsigned long FAST_RETURN_START_US  = 1200;
const unsigned long FAST_RETURN_TARGET_US = 150;

// ── Hardware Objects ──────────────────────────────────────────────────
SPIClass fspi(FSPI);
Adafruit_ILI9341 tft = Adafruit_ILI9341(&fspi, TFT_DC, TFT_CS, TFT_RST);
HX711 scale;

// ── State Variables ───────────────────────────────────────────────────
long maxTravelSteps     = 0;
long stepsFromStart     = 0;

float targetFlowMlPerMin       = 10.0;
float activeStepsPerSec        = 0.0;
unsigned long forwardStepIntervalUs      = 0;
unsigned long currentForwardIntervalUs   = FORWARD_RAMP_START_US;

float currentLoadG    = 0.0;
float deliveredMl     = 0.0;
bool  isRunning       = false;
bool  overloadTripped = false;
bool  strokeLimitReached = false;
bool  uiDirty         = true;
String inputBuffer    = "";

// ── Web Command Flags ─────────────────────────────────────────────────
bool webReturnRequested  = false;
bool webAbortRequested   = false;
bool webStartToggleReq   = false;
bool webTareRequested    = false;

// ── Timing Trackers ───────────────────────────────────────────────────
unsigned long lastStepMicros = 0;
unsigned long lastUiMillis   = 0;
unsigned long lastLoadMillis = 0;
unsigned long lastBtnMillis  = 0;
unsigned long lastWebMillis  = 0;
unsigned long lastMqttReconnectMs = 0;
unsigned long lastMqttPublishMs   = 0;
unsigned long lastAlarmBlinkMs    = 0;
unsigned long lastAlarmCheckMs    = 0;
bool          alarmPulseState     = false;
bool          alarmMuted          = false;

// ============================================================
//  KINEMATICS HELPERS
// ============================================================
float getStepsPerMm() {
  return MICROSTEPS_PER_REV / SCREW_LEAD_MM_PER_REV;
}

float getStepsPerMl() {
  float r       = SYRINGE_INNER_DIA_MM * 0.5f;
  float areaMm2 = (float)M_PI * r * r;
  float mmPerMl = 1000.0f / areaMm2;
  return mmPerMl * getStepsPerMm() * FLOW_CALIBRATION_FACTOR;
}

void recalculateForwardTiming() {
  if (targetFlowMlPerMin <= 0.0f) {
    activeStepsPerSec    = 0.0f;
    forwardStepIntervalUs = 0;
    return;
  }

  activeStepsPerSec = (targetFlowMlPerMin / 60.0f) * getStepsPerMl();
  if (activeStepsPerSec > 0.05f) {
    forwardStepIntervalUs = (unsigned long)(1000000.0f / activeStepsPerSec);
    if (forwardStepIntervalUs < MIN_STEP_INTERVAL_US)
      forwardStepIntervalUs = MIN_STEP_INTERVAL_US;
  } else {
    forwardStepIntervalUs = 0;
  }

  Serial.printf("Flow: %.2f mL/min | Steps/s: %.1f | Interval: %lu us\n",
    targetFlowMlPerMin, activeStepsPerSec, forwardStepIntervalUs);
}

// ============================================================
//  TFT DISPLAY
// ============================================================
void drawStaticUI() {
  tft.fillScreen(ILI9341_BLACK);
  tft.fillRect(0, 0, 320, 34, ILI9341_NAVY);
  tft.drawFastHLine(0, 34, 320, ILI9341_CYAN);
  tft.setTextColor(ILI9341_WHITE);
  tft.setTextSize(2);
  tft.setCursor(12, 9);
  tft.print("50mL PUMP KEYPAD");

  tft.fillRect(10, 44, 300, 124, ILI9341_DARKGREY);
  tft.drawRect(10, 44, 300, 124, ILI9341_CYAN);

  tft.fillRect(10, 176, 300, 54, ILI9341_BLACK);
  tft.drawRect(10, 176, 300, 54, ILI9341_WHITE);
}

void updateUI(const char* statusText, uint16_t statusColor) {
  float posCm = ((float)stepsFromStart / getStepsPerMm()) / 10.0f;

  tft.fillRect(18, 52, 284, 108, ILI9341_DARKGREY);

  tft.setTextColor(ILI9341_YELLOW); tft.setTextSize(2);
  tft.setCursor(20, 56);
  tft.print("Flow: "); tft.print(targetFlowMlPerMin, 1); tft.print(" mL/m");

  tft.setTextColor(ILI9341_WHITE);
  tft.setCursor(20, 84);
  tft.print("Pos:"); tft.print(posCm, 1);
  tft.print("/"); tft.print(MAX_STROKE_CM, 1); tft.print("cm");

  tft.setTextColor(ILI9341_CYAN);
  tft.setCursor(20, 112);
  tft.print("Load:"); tft.print(currentLoadG, 0);
  tft.print("g Sent:"); tft.print(deliveredMl, 1);

  tft.setTextColor(ILI9341_ORANGE); tft.setTextSize(1);
  tft.setCursor(20, 144);
  tft.print("Entry (*=dot, #=set): ");
  tft.print(inputBuffer.length() > 0 ? inputBuffer : "-");

  tft.fillRect(18, 184, 284, 38, ILI9341_BLACK);
  tft.setTextColor(statusColor); tft.setTextSize(2);
  tft.setCursor(20, 195);
  tft.print(statusText);
}

// ============================================================
//  PUMP CONTROL
// ============================================================
void toggleStartPause() {
  if (overloadTripped || strokeLimitReached) {
    overloadTripped      = false;
    strokeLimitReached   = false;
    stepsFromStart       = 0;
    deliveredMl          = 0.0f;
    isRunning            = false;
    digitalWrite(EN_PIN, HIGH);
    uiDirty = true;
  } else {
    isRunning = !isRunning;
    if (isRunning) {
      if (stepsFromStart >= maxTravelSteps) {
        strokeLimitReached = true;
        isRunning          = false;
        digitalWrite(EN_PIN, HIGH);
        uiDirty = true;
      } else {
        recalculateForwardTiming();
        updateUI("PUSHING SYRINGE", ILI9341_GREEN);
        uiDirty = false;
        currentForwardIntervalUs = max(forwardStepIntervalUs, FORWARD_RAMP_START_US);
        digitalWrite(DIR_PIN, PUSH_DIR_HIGH ? HIGH : LOW);
        digitalWrite(EN_PIN, LOW);
        delay(20);
        lastStepMicros = micros();
      }
    } else {
      digitalWrite(EN_PIN, HIGH);
      uiDirty = true;
    }
  }
}

void runFastReturnToInitial() {
  isRunning          = false;
  overloadTripped    = false;
  strokeLimitReached = false;
  webAbortRequested  = false;

  Serial.printf("Fast Return: returning %ld steps\n", stepsFromStart);

  if (stepsFromStart <= 0) {
    stepsFromStart = 0;
    deliveredMl    = 0.0f;
    digitalWrite(EN_PIN, HIGH);
    updateUI("AT START (0.0cm)", ILI9341_GREEN);
    return;
  }

  updateUI("FAST RETURN (A=STOP)", ILI9341_CYAN);

  digitalWrite(EN_PIN, LOW);
  digitalWrite(DIR_PIN, PUSH_DIR_HIGH ? LOW : HIGH);
  delay(20);

  unsigned long currentDelayUs = FAST_RETURN_START_US;
  float mlPerStep = 1.0f / getStepsPerMl();
  bool  aborted   = false;

  while (stepsFromStart > 0) {
    if (currentDelayUs > FAST_RETURN_TARGET_US) currentDelayUs--;

    digitalWrite(STEP_PIN, HIGH);
    delayMicroseconds(5);
    digitalWrite(STEP_PIN, LOW);
    delayMicroseconds(currentDelayUs);

    stepsFromStart--;
    deliveredMl -= mlPerStep;
    if (deliveredMl < 0.0f) deliveredMl = 0.0f;

    if (stepsFromStart % 1000 == 0) {
      server.handleClient();
      if (mqttClient.connected()) mqttClient.loop();
      char k = keypad.getKey();
      if (k == 'A' || webAbortRequested) {
        aborted           = true;
        webAbortRequested = false;
        break;
      }
      yield();
    }
  }

  digitalWrite(EN_PIN, HIGH);

  if (aborted) {
    Serial.printf("Return aborted. Steps remaining: %ld\n", stepsFromStart);
    updateUI("RETURN STOPPED", ILI9341_YELLOW);
  } else {
    stepsFromStart = 0;
    deliveredMl    = 0.0f;
    Serial.println("Returned to start.");
    updateUI("AT START (A=GO)", ILI9341_GREEN);
  }
  uiDirty = false;
}

// ============================================================
//  WEB SERVER HANDLERS
// ============================================================

// ── Root: serve the full dashboard from PROGMEM ───────────────────────
void handleRoot() {
  server.send_P(200, "text/html", INDEX_HTML);
}

// ── Shared Telemetry JSON Builder ────────────────────────────────────
void buildTelemetryJson(char* buf, size_t len) {
  const char* stateStr;
  if (overloadTripped)         stateStr = "OVERLOAD";
  else if (strokeLimitReached) stateStr = "MAX LIMIT";
  else if (isRunning)          stateStr = "PUSHING";
  else if (stepsFromStart > 0) stateStr = "PAUSED";
  else                         stateStr = "READY";

  float posCm = ((float)stepsFromStart / getStepsPerMm()) / 10.0f;

  snprintf(buf, len,
    "{"
      "\"pump_id\":\"%s\","
      "\"state\":\"%s\","
      "\"flow_ml_min\":%.2f,"
      "\"delivered_ml\":%.3f,"
      "\"pos_cm\":%.3f,"
      "\"load_g\":%.1f"
    "}",
    PUMP_ID,
    stateStr,
    isRunning ? targetFlowMlPerMin : 0.0f,
    deliveredMl,
    posCm,
    currentLoadG
  );
}

// ── Telemetry JSON: polled by local dashboard every 1 s ──────────────
void handleTelemetry() {
  char buf[256];
  buildTelemetryJson(buf, sizeof(buf));

  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.send(200, "application/json", buf);
}

// ============================================================
//  MOSQUITTO MQTT HANDLERS
// ============================================================
void mqttCallback(char* topic, byte* payload, unsigned int length) {
  String msg;
  msg.reserve(length + 1);
  for (unsigned int i = 0; i < length; i++) {
    msg += (char)payload[i];
  }
  msg.trim();
  Serial.printf("MQTT [%s]: %s\n", topic, msg.c_str());

  if (msg.indexOf("\"stop\"") >= 0 || msg == "stop") {
    webAbortRequested = true;
    alarmMuted        = true;
    digitalWrite(BUZZER_PIN, LOW);
    if (overloadTripped && fabs(currentLoadG) < MAX_SAFE_LOAD_G) {
      overloadTripped = false;
    }
    if (isRunning) {
      isRunning = false;
      digitalWrite(EN_PIN, HIGH);
    }
    uiDirty = true;
    lastMqttPublishMs = 0;
  } else if (msg.indexOf("\"ack\"") >= 0 || msg == "ack") {
    alarmMuted = true;
    digitalWrite(BUZZER_PIN, LOW);
    if (overloadTripped && fabs(currentLoadG) < MAX_SAFE_LOAD_G) {
      overloadTripped = false;
    }
    uiDirty = true;
    lastMqttPublishMs = 0;
  } else if (msg.indexOf("\"mute\"") >= 0 || msg == "mute") {
    alarmMuted = true;
    digitalWrite(BUZZER_PIN, LOW);
  } else if (msg.indexOf("\"unmute\"") >= 0 || msg == "unmute") {
    alarmMuted = false;
  } else if (msg.indexOf("\"toggle\"") >= 0 || msg == "toggle") {
    webStartToggleReq = true;
  } else if (msg.indexOf("\"return\"") >= 0 || msg == "return") {
    webReturnRequested = true;
  } else if (msg.indexOf("\"tare\"") >= 0 || msg == "tare") {
    if (!isRunning) webTareRequested = true;
  } else if (msg.indexOf("\"setflow\"") >= 0 || msg.startsWith("setflow:")) {
    float val = 0.0f;
    int valIdx = msg.indexOf("\"val\"");
    if (valIdx >= 0) {
      int colon = msg.indexOf(':', valIdx);
      if (colon >= 0) val = msg.substring(colon + 1).toFloat();
    } else if (msg.startsWith("setflow:")) {
      val = msg.substring(8).toFloat();
    }
    if (val > 0.0f && val <= 200.0f) {
      targetFlowMlPerMin = val;
      recalculateForwardTiming();
      if (!isRunning) uiDirty = true;
    }
  }
}

void ensureMqttConnected() {
  if (WiFi.status() != WL_CONNECTED) return;
  if (mqttClient.connected()) return;
  if (millis() - lastMqttReconnectMs < 5000) return;
  lastMqttReconnectMs = millis();

  String statusTopic = String("medflow/") + PUMP_ID + "/status";
  String cmdTopic    = String("medflow/") + PUMP_ID + "/cmd";
  String clientId    = String("MedFlow-") + PUMP_ID + "-" + String((uint32_t)ESP.getEfuseMac(), HEX);

  // Connect with Last Will & Testament so dashboard sees "offline" if pump disconnects
  if (mqttClient.connect(clientId.c_str(), nullptr, nullptr, statusTopic.c_str(), 1, true, "offline")) {
    Serial.println("MQTT connected to Mosquitto");
    mqttClient.publish(statusTopic.c_str(), "online", true);
    mqttClient.subscribe(cmdTopic.c_str());
    mqttClient.subscribe("medflow/all/cmd");
  } else {
    Serial.printf("MQTT connect failed, rc=%d\n", mqttClient.state());
  }
}

void publishMqttTelemetry() {
  if (!mqttClient.connected()) return;
  if (millis() - lastMqttPublishMs < 1000) return;
  lastMqttPublishMs = millis();

  char buf[256];
  buildTelemetryJson(buf, sizeof(buf));
  String telTopic = String("medflow/") + PUMP_ID + "/telemetry";
  mqttClient.publish(telTopic.c_str(), buf);
}

// ── Set flow rate: /setflow?val=10.5 ─────────────────────────────────
void handleSetFlow() {
  if (server.hasArg("val")) {
    float val = server.arg("val").toFloat();
    if (val > 0.0f && val <= 200.0f) {
      targetFlowMlPerMin = val;
      recalculateForwardTiming();
      if (!isRunning) uiDirty = true;
    }
  }
  server.sendHeader("Location", "/");
  server.send(303);
}

void handleToggle() {
  webStartToggleReq = true;
  server.send(200, "text/plain", "Toggled");
}

void handleReturn() {
  webReturnRequested = true;
  server.send(200, "text/plain", "Fast Return Started");
}

void handleStop() {
  webAbortRequested = true;
  if (isRunning) {
    isRunning = false;
    digitalWrite(EN_PIN, HIGH);
    uiDirty = true;
  }
  server.send(200, "text/plain", "Stopped");
}

void handleTare() {
  if (!isRunning) webTareRequested = true;
  server.send(200, "text/plain", "Taring");
}

// ============================================================
//  KEYPAD INPUT
// ============================================================
void handleKeypadInput() {
  char k = keypad.getKey();
  if (!k) return;

  unsigned long nowMs = millis();
  if (nowMs - lastBtnMillis < 80) return;
  lastBtnMillis = nowMs;

  Serial.printf("Key: %c\n", k);

  if ((k >= '0' && k <= '9') ||
      (k == '*' && inputBuffer.indexOf('.') == -1)) {
    if (inputBuffer.length() < 6) {
      inputBuffer += (k == '*' ? '.' : k);
      if (!isRunning) uiDirty = true;
    }
  } else if (k == '#') {
    if (inputBuffer.length() > 0) {
      float val = inputBuffer.toFloat();
      if (val > 0.0f && val <= 200.0f) {
        targetFlowMlPerMin = val;
        recalculateForwardTiming();
      }
      inputBuffer = "";
      if (!isRunning) uiDirty = true;
    }
  } else if (k == 'D') {
    inputBuffer = "";
    if (!isRunning) uiDirty = true;
  } else if (k == 'B') {
    runFastReturnToInitial();
  } else if (k == 'A') {
    toggleStartPause();
  } else if (k == 'C' && !isRunning) {
    updateUI("TARING...", ILI9341_YELLOW);
    if (scale.is_ready()) {
      scale.tare(10);
      currentLoadG = 0.0f;
    }
    uiDirty = true;
  }
}

// ============================================================
//  SETUP
// ============================================================
void setup() {
  Serial.begin(115200);
  delay(500);

  maxTravelSteps = (long)round((MAX_STROKE_CM * 10.0f) * getStepsPerMm());

  pinMode(STEP_PIN, OUTPUT);
  pinMode(DIR_PIN,  OUTPUT);
  pinMode(EN_PIN,   OUTPUT);
  digitalWrite(DIR_PIN, PUSH_DIR_HIGH ? HIGH : LOW);
  digitalWrite(EN_PIN,  HIGH);

  pinMode(GREEN_LED_PIN, OUTPUT);
  pinMode(RED_LED_PIN,   OUTPUT);
  pinMode(BUZZER_PIN,    OUTPUT);
  digitalWrite(GREEN_LED_PIN, HIGH);
  digitalWrite(RED_LED_PIN,   LOW);
  digitalWrite(BUZZER_PIN,    LOW);

  // TFT
  fspi.begin(TFT_SCK, TFT_MISO, TFT_MOSI, TFT_CS);
  tft.begin(4000000);
  tft.setRotation(1);
  drawStaticUI();
  updateUI("CONNECTING WIFI...", ILI9341_YELLOW);

  // WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  unsigned long wifiStart = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - wifiStart < 15000) {
    delay(500);
    Serial.print(".");
  }

  if (WiFi.status() == WL_CONNECTED) {
    String ip = WiFi.localIP().toString();
    Serial.println("\nConnected! IP: " + ip);
    // Show IP on TFT so you know where to point the browser
    String msg = "IP:" + ip;
    updateUI(msg.c_str(), ILI9341_CYAN);
    delay(3000);
  } else {
    Serial.println("\nWiFi Failed — Offline Mode");
    updateUI("WIFI FAILED", ILI9341_RED);
    delay(1500);
  }

  // Web routes
  server.on("/",          handleRoot);        // serves PROGMEM dashboard
  server.on("/telemetry", handleTelemetry);   // JSON polled by dashboard
  server.on("/setflow",   handleSetFlow);
  server.on("/toggle",    handleToggle);
  server.on("/return",    handleReturn);
  server.on("/stop",      handleStop);
  server.on("/tare",      handleTare);
  server.begin();
  Serial.println("HTTP server started");

  // Mosquitto MQTT
  mqttClient.setServer(MQTT_BROKER, MQTT_PORT);
  mqttClient.setCallback(mqttCallback);
  ensureMqttConnected();

  // Load cell
  updateUI("TARING LOAD CELL...", ILI9341_YELLOW);
  scale.begin(HX711_DT, HX711_SCK);
  scale.set_scale();
  scale.tare(15);
  scale.set_scale(calibration_factor);

  recalculateForwardTiming();
  updateUI("A=START  B=FAST RET", ILI9341_GREEN);
  uiDirty = false;
}

// ============================================================
//  HARDWARE ALARM (GREEN/RED BULBS + BUZZER)
// ============================================================
void updateAlarmHardware(bool forceNow = false) {
  unsigned long nowMs = millis();
  if (!forceNow && (nowMs - lastAlarmCheckMs < 100)) return;
  lastAlarmCheckMs = nowMs;

  if (overloadTripped) {
    digitalWrite(GREEN_LED_PIN, LOW);
    digitalWrite(RED_LED_PIN,   HIGH);
    if (alarmMuted) {
      digitalWrite(BUZZER_PIN, LOW);
      alarmPulseState = false;
    } else if (nowMs - lastAlarmBlinkMs >= 350) {
      lastAlarmBlinkMs = nowMs;
      alarmPulseState  = !alarmPulseState;
      digitalWrite(BUZZER_PIN, alarmPulseState ? HIGH : LOW);
    }
  } else {
    digitalWrite(GREEN_LED_PIN, HIGH);
    digitalWrite(RED_LED_PIN,   LOW);
    digitalWrite(BUZZER_PIN,    LOW);
    alarmPulseState = false;
    alarmMuted      = false;
  }
}

// ============================================================
//  LOOP
// ============================================================
void loop() {
  updateAlarmHardware();
  // ── Web & MQTT requests (every 10 ms, non-blocking) ──
  if (millis() - lastWebMillis >= 10) {
    lastWebMillis = millis();
    server.handleClient();
    ensureMqttConnected();
    if (mqttClient.connected()) {
      mqttClient.loop();
    }
  }
  publishMqttTelemetry();

  // ── Process web command flags ──
  if (webStartToggleReq) {
    webStartToggleReq = false;
    toggleStartPause();
  }
  if (webReturnRequested) {
    webReturnRequested = false;
    runFastReturnToInitial();
  }
  if (webTareRequested) {
    webTareRequested = false;
    if (!isRunning) {
      updateUI("TARING...", ILI9341_YELLOW);
      if (scale.is_ready()) {
        scale.tare(10);
        currentLoadG = 0.0f;
      }
      uiDirty = true;
    }
  }

  // ── Keypad ──
  handleKeypadInput();

  // ── Load cell polling (every 150 ms) ──
  if (millis() - lastLoadMillis >= 150) {
    lastLoadMillis = millis();
    if (scale.is_ready()) {
      float newLoad = scale.get_units(1);
      if (fabs(newLoad - currentLoadG) >= 1.0f) {
        currentLoadG = newLoad;
        if (!isRunning) uiDirty = true;
      }
      // Overload protection (>= 20.0 N / 2039 g)
      if (!overloadTripped && fabs(currentLoadG) >= MAX_SAFE_LOAD_G) {
        overloadTripped = true;
        alarmMuted      = false;
        isRunning       = false;
        digitalWrite(EN_PIN, HIGH);
        updateAlarmHardware(true);
        Serial.printf("EMERGENCY OVERLOAD at %.1f g — Pump stopped!\n", currentLoadG);
        uiDirty = true;
        lastMqttPublishMs = 0; // push OVERLOAD telemetry immediately
      }
    }
  }

  // ── Stepper stepping (precise hardware-timed loop) ──
  if (isRunning && !overloadTripped && !strokeLimitReached && forwardStepIntervalUs > 0) {
    unsigned long nowUs = micros();
    if (nowUs - lastStepMicros >= currentForwardIntervalUs) {
      lastStepMicros = nowUs;

      // Smooth acceleration ramp
      if (currentForwardIntervalUs > forwardStepIntervalUs + 4)
        currentForwardIntervalUs -= 4;
      else
        currentForwardIntervalUs = forwardStepIntervalUs;

      digitalWrite(STEP_PIN, HIGH);
      delayMicroseconds(20);
      digitalWrite(STEP_PIN, LOW);

      stepsFromStart++;
      deliveredMl += 1.0f / getStepsPerMl();

      if (stepsFromStart >= maxTravelSteps) {
        stepsFromStart     = maxTravelSteps;
        strokeLimitReached = true;
        isRunning          = false;
        digitalWrite(EN_PIN, HIGH);
        uiDirty = true;
      }
    }
  } else {
    digitalWrite(EN_PIN, HIGH);
  }

  // ── TFT refresh (only when motor idle and display needs update) ──
  if (!isRunning && uiDirty && (millis() - lastUiMillis >= 200)) {
    lastUiMillis = millis();
    uiDirty      = false;
    if (overloadTripped)
      updateUI("OVERLOAD! B=RET A=CLR", ILI9341_RED);
    else if (strokeLimitReached)
      updateUI("MAX 10.5CM! PRESS B", ILI9341_RED);
    else
      updateUI("PAUSED (B=RET A=GO)", ILI9341_YELLOW);
  }
}

