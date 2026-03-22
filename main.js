const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 450,

    frame: false,          // removes title bar
    transparent: true,     // allows overlay transparency
    alwaysOnTop: true,     // stays above all apps
    hasShadow: false,

    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html');

  // OPTIONAL: keeps it above fullscreen apps (games)
  win.setAlwaysOnTop(true, "screen-saver");

  // OPTIONAL: removes background flash
  win.setBackgroundColor('#00000000');
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});