'use strict'

const release = document.getElementById('version')
release.textContent = release.href.split('/').pop()

const film = document.querySelector('video')

function showPanel(play = false) {
  const panel = document.getElementById(location.hash.slice(1))
  const previous = document.querySelector('dialog[open]')
  if (previous === panel) return
  if (previous) {
    previous.close()
    if (previous.contains(film)) {
      film.pause()
      if (film.currentTime) film.currentTime = 0
    }
  }
  if (!(panel instanceof HTMLDialogElement)) return
  panel.showModal()
  // Only a deliberate click starts audio. Shared links open the player paused.
  if (play && panel.contains(film)) film.play().catch(() => {})
}

function dismiss() {
  if (history.state?.fromCover) {
    history.back()
  } else {
    history.replaceState(null, '', location.pathname + location.search)
    showPanel()
  }
}

for (const link of document.querySelectorAll('a[aria-haspopup="dialog"]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    history.pushState({fromCover: true}, '', link.hash)
    showPanel(true)
  })
}

for (const panel of document.querySelectorAll('dialog')) {
  panel.addEventListener('cancel', event => {
    event.preventDefault()
    dismiss()
  })
  panel.querySelector('.close').addEventListener('click', event => {
    event.preventDefault()
    dismiss()
  })
  panel.addEventListener('click', event => {
    if (event.target !== panel) return
    const box = panel.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dismiss()
  })
}

window.addEventListener('hashchange', () => showPanel())
showPanel()
