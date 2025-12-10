const { app, BrowserWindow } = require('electron/main')
const path = require('node:path')

function createWindow () {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  })

  win.loadFile('index.html')    
  win.webContents.openDevTools()
  setInterval(() => {
    const metrics = app.getAppMetrics();
    console.log(metrics);
}, 50000);
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})
app.on("child-process-gone", (event, details) => {
  if (details.type === "GPU") {
      console.log("Ecka GPU process crashed:", details.reason);

      // Example: reload your window
      for (const window of BrowserWindow.getAllWindows()) {
          window.reload();
      }
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})