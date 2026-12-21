# Run the MedFlow Website and Mosquitto

These instructions work on Windows, macOS, and Linux. Install **Node.js/npm** and **Mosquitto**, and make sure both `npm` and `mosquitto` are available in your terminal's `PATH`.

Run Mosquitto and the website in **two separate terminals**. In each terminal, first change to the repository root (`e22-3yp-MedFlow`), so the relative config and project paths resolve correctly.

## 1. Start Mosquitto

### Windows PowerShell

```powershell
Set-Location 'C:\path\to\e22-3yp-MedFlow'
mosquitto -c '.\code\medflow_firmware\mosquitto_medflow.conf' -v
```

### macOS or Linux

```sh
cd /path/to/e22-3yp-MedFlow
mosquitto -c ./code/medflow_firmware/mosquitto_medflow.conf -v
```

Replace the example repository paths with the actual location of your checkout. Keep this terminal open while using the dashboard. Mosquitto listens on port `1883` for MQTT devices and port `9001` for the website's WebSocket connection.

## 2. Start the frontend website

### Windows PowerShell

```powershell
Set-Location 'C:\path\to\e22-3yp-MedFlow\code\frontend'
npm install
npm run dev -- --host 127.0.0.1
```

### macOS or Linux

```sh
cd /path/to/e22-3yp-MedFlow/code/frontend
npm install
npm run dev -- --host 127.0.0.1
```

Replace the example path with the actual location of your checkout. When Vite reports that it is ready, open:

```text
http://127.0.0.1:5173/
```

Keep the frontend terminal open too. Run `npm install` once after cloning or when dependencies change; after that, `npm run dev -- --host 127.0.0.1` is sufficient.

## Stop the services

Press `Ctrl+C` in each terminal.

## Network safety

The supplied Mosquitto config allows anonymous connections and listens on all network interfaces. Use it only on a trusted network; do not expose its MQTT ports to the public internet.
