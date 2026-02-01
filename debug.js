console.log('Checking Electron...')
try {
  const electron = require('electron')
  console.log('Electron object:', Object.keys(electron))
  console.log('App available:', !!electron.app)
  console.log('BrowserWindow available:', !!electron.BrowserWindow)
} catch (e) {
  console.error('Error loading Electron:', e.message)
}