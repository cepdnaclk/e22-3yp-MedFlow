# Run MedFlow Website and Mosquitto

Run these commands from the repository root in **two separate PowerShell terminals**.

## 1. Start Mosquitto

```powershell
& 'C:\Program Files\Mosquitto\mosquitto.exe' -c '.\code\medflow_firmware\mosquitto_medflow.conf' -v
```

Keep this terminal open while using the dashboard. Mosquitto listens on port `1883` for MQTT devices and port `9001` for the website's WebSocket connection.

## 2. Start the frontend website

```powershell
Set-Location '.\code\frontend'
npm install
npm run dev -- --host 127.0.0.1
```

Keep this terminal open too. When Vite reports that it is ready, open:

```text
http://127.0.0.1:5173/
```

## Stop the services

Press `Ctrl+C` in each terminal to stop the frontend and Mosquitto.

## Network safety

The supplied Mosquitto config allows anonymous connections and listens on all network interfaces. Use it only on a trusted network; do not expose its MQTT ports to the public internet.
