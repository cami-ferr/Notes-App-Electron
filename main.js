const { app, BrowserWindow } = require("electron");
const remoteMain = require("@electron/remote/main");
let janelaPrincipal;

remoteMain.initialize();

function criarJanela() {
    const win = new BrowserWindow({
        width: 337,
        height: 445,
        resizable: false,
        frame: false,
        transparent:true,
        hasShadow: false,
        useContentSize: true,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    remoteMain.enable(win.webContents);
    win.loadFile("index.html");
    win.center();
}

app.whenReady().then(criarJanela);

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});

const { ipcMain } = require("electron");

ipcMain.on("nova-nota", () => {
    criarJanela();
});


