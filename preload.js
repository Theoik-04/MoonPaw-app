const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  openOAuth: () => ipcRenderer.invoke("open-oauth"),
  openDashboard: () => ipcRenderer.invoke("open-dashboard")
});
