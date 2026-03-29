const ipcRenderer = window.require('electron').ipcRenderer

function createStarButton (isPinned) {
  var star = document.createElement('span')
  star.className = 'star-btn'
  star.innerHTML = isPinned ? '★' : '☆'
  star.title = isPinned ? '取消收藏' : '收藏'
  return star
}

function createDiv (text, label, index, isPinned) {
  var div = document.createElement('div')
  div.id = 'clip_' + index
  div.className = 'item'
  if (isPinned) {
    div.className += ' pinned'
  }
  div.nodeValue = text
  if (!text.trim()) {
    div.style.height = '15px'
  }

  var contentSpan = document.createElement('span')
  contentSpan.className = 'content'
  contentSpan.appendChild(document.createTextNode(label))

  var starBtn = createStarButton(isPinned)
  starBtn.onclick = function (e) {
    e.stopPropagation()
    ipcRenderer.invoke('togglePin', text).then(function (newPinnedState) {
      starBtn.innerHTML = newPinnedState ? '★' : '☆'
      starBtn.title = newPinnedState ? '取消收藏' : '收藏'
      if (newPinnedState) {
        div.classList.add('pinned')
      } else {
        div.classList.remove('pinned')
      }
      refreshList()
    })
  }

  div.appendChild(contentSpan)
  div.appendChild(starBtn)

  div.onclick = function () {
    ipcRenderer.invoke('setClipboard', text)
  }
  return div
}

function refreshList () {
  ipcRenderer.send('requestClipboardContents')
}

window.onload = function () {
  ipcRenderer.on('clipboardContents', function (event, message) {
    var clipDiv = document.getElementById('clipHistory')
    clipDiv.innerHTML = ''
    var clipList = message.copied

    var docFrag = document.createDocumentFragment()
    for (var i = 0; i < clipList.length; i++) {
      docFrag.appendChild(createDiv(clipList[i].text, clipList[i].label, i, clipList[i].pinned))
    }
    clipDiv.appendChild(docFrag)
  })

  refreshList()
}
