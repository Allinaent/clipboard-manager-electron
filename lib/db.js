const { app } = require('electron')
const fs = require('fs')
const path = require('path')
const low = require('lowdb')
const FileSync = require('lowdb/adapters/FileSync')
const Store = require('electron-store')

const userData = app.getPath('userData')
const dbPath = path.join(userData, 'copied.json')

if (!fs.existsSync(userData)) {
  fs.mkdirSync(userData, { recursive: true })
}

if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, '{}')
}

const adapter = new FileSync(dbPath)
const db = low(adapter)

db.defaults({ copied: [], autoLaunch: true, firstTime: false, copiedQty: 10 })
  .write()

const store = new Store({
  name: 'pinned-clips'
})

module.exports = { db, store }
