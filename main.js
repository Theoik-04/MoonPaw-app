const { app, BrowserWindow, ipcMain, shell } = require("electron");
const { autoUpdater } = require("electron-updater");
const path = require("path");
const config = require("./config.json");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 600,
    resizable: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js")
    }
  });

  mainWindow.loadFile("renderer/index.html");

  // ⭐ Auto-update kontrola
  autoUpdater.checkForUpdatesAndNotify();
}

// ⭐ Logování auto-update (volitelné, ale užitečné)
autoUpdater.on("update-available", () => {
  console.log("Update available");
});

autoUpdater.on("update-downloaded", () => {
  console.log("Update downloaded");
});

// ⭐ Otevření Discord OAuth v externím okně
ipcMain.handle("open-oauth", async () => {
  const authUrl =
    `https://discord.com/oauth2/authorize` +
    `?client_id=${config.clientId}` +
    `&response_type=code` +
    `&redirect_uri=${encodeURIComponent(config.redirectUri)}` +
    `&scope=identify`;

  await shell.openExternal(authUrl);
});

// ⭐ Po úspěšném loginu přepnutí na dashboard
ipcMain.handle("open-dashboard", () => {
  if (mainWindow) {
    mainWindow.loadFile("renderer/dashboard.html");
  }
});

app.whenReady().then(() => {
  createWindow();
});
