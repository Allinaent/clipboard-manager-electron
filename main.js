global.win = null
global.title = 'Clipboard Manager Electron'

const { app, dialog } = require('electron')
const path = require('path')

// In development mode, use local data directory
if (process.env.NODE_ENV === 'development') {
  const localDataDir = path.join(__dirname, 'data')
  app.setPath('userData', localDataDir)
}

const createWindow = require('./lib/create_window')

require('./lib/events')()

app.on('second-instance', () => {
  dialog.showMessageBox({
    type: 'info',
    title,
    message: 'An instance of ' + title + ' already open',
    buttons: ['Ok']
  })
})

app.on('ready', createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (win === null) {
    createWindow()
  }
})
