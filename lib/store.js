const Store = require('electron-store')
const { app } = require('electron')

const userData = app.getPath('userData')

const store = new Store({
  cwd: userData,
  defaults: {
    pinned: []
  }
})

function getPinned () {
  return store.get('pinned', [])
}

function setPinned (pinned) {
  store.set('pinned', pinned)
}

function addPinned (text) {
  const pinned = getPinned()
  if (!pinned.includes(text)) {
    pinned.push(text)
    setPinned(pinned)
  }
}

function removePinned (text) {
  const pinned = getPinned()
  const index = pinned.indexOf(text)
  if (index > -1) {
    pinned.splice(index, 1)
    setPinned(pinned)
  }
}

function togglePinned (text) {
  const pinned = getPinned()
  if (pinned.includes(text)) {
    removePinned(text)
    return false
  } else {
    addPinned(text)
    return true
  }
}

function isPinned (text) {
  const pinned = getPinned()
  return pinned.includes(text)
}

module.exports = {
  getPinned,
  setPinned,
  addPinned,
  removePinned,
  togglePinned,
  isPinned
}
