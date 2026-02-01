try {
  const electron = require('electron')
  const { app, BrowserWindow } = electron
  const path = require('path')

  let mainWindow

  function createWindow() {
    mainWindow = new BrowserWindow({
      width: 1000,
      height: 700,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false
      }
    })

    mainWindow.loadFile('mock-interview.html')
    
    mainWindow.on('closed', () => {
      mainWindow = null
    })
  }

  app.on('ready', createWindow)

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit()
    }
  })

  app.on('activate', () => {
    if (mainWindow === null) {
      createWindow()
    }
  })

} catch (error) {
  console.error('Failed to load Electron:', error)
  process.exit(1)
}