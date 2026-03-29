const ipcRenderer = window.require('electron').ipcRenderer

console.log('Clipboard history component loaded')

function createDiv (text, label, index, pinned) {
  console.log('Creating div for:', label, 'pinned:', pinned)
  var div = document.createElement('div')
  div.id = 'clip_' + index
  div.className = 'item' + (pinned ? ' pinned' : '')
  div.nodeValue = text

  if (!text.trim()) {
    div.style.height = '15px'
  }

  var starBtn = document.createElement('span')
  starBtn.className = 'star-btn' + (pinned ? ' active' : '')
  starBtn.innerHTML = pinned ? '★' : '☆'
  starBtn.title = pinned ? '取消收藏' : '收藏'
  starBtn.onclick = function (e) {
    e.stopPropagation()
    togglePinned(text, starBtn, div)
  }

  var contentSpan = document.createElement('span')
  contentSpan.className = 'item-content'
  contentSpan.onclick = function () {
    ipcRenderer.invoke('setClipboard', text)
  }
  contentSpan.appendChild(document.createTextNode(label))

  div.appendChild(starBtn)
  div.appendChild(contentSpan)

  return div
}

async function togglePinned (text, starBtn, div) {
  console.log('Toggling pinned for:', text)
  const isPinned = await ipcRenderer.invoke('togglePinned', text)
  console.log('New pinned state:', isPinned)
  starBtn.innerHTML = isPinned ? '★' : '☆'
  starBtn.className = 'star-btn' + (isPinned ? ' active' : '')
  starBtn.title = isPinned ? '取消收藏' : '收藏'
  if (isPinned) {
    div.classList.add('pinned')
  } else {
    div.classList.remove('pinned')
  }
  refreshList()
}

function refreshList () {
  ipcRenderer.send('refreshClipboard')
}

window.onload = function () {
  console.log('Window loaded, waiting for clipboard contents...')
  ipcRenderer.on('clipboardContents', (event, message) => {
    console.log('Received clipboard contents:', message)
    var clipDiv = document.getElementById('clipHistory')
    clipDiv.innerHTML = ''

    var clipList = message.copied
    console.log('Clip list length:', clipList ? clipList.length : 0)

    if (!clipList || clipList.length === 0) {
      clipDiv.appendChild(document.createTextNode('No clipboard history'))
      return
    }

    var docFrag = document.createDocumentFragment()
    for (var i = clipList.length - 1; i >= 0; i--) {
      docFrag.appendChild(createDiv(clipList[i].text, clipList[i].label, i, clipList[i].pinned))
    }
    clipDiv.appendChild(docFrag)
  })
}
