'use strict'
const get = id => document.getElementById(id)
const entries = [
  ['portal', 'Strażnicy', 'Przez całą noc słyszałem, jak deszcz uderza o kamień. Dopiero nad ranem zobaczyłem, że woda cieknie im z ust.', 'Dwie kamienne twarze strzegą wysokich wrót'],
  ['schody', 'Spocznik', 'Przy trzeciej lampie zgubiłem rachubę. Podniosłem wzrok i zobaczyłem na murze tę samą rysę.', 'Strome stopnie przy świetle jednej latarni'],
  ['nawa', 'Dolna sala', 'Powietrze stoi. Łańcuchy wciąż się kołyszą.', 'Sklepiona sala z żelaznymi prętami w półmroku'],
  ['klatka', 'Oddech', 'Kiedy wstrzymuję oddech, przez chwilę słyszę drugi.', 'Za prętami majaczy skulona postać'],
  ['zejscie', 'Pod ziemią', 'Na wieży mogłem liczyć lampy. Tu każde drzwi prowadzą gdzie indziej, niż pamiętam.', 'Pod kamiennym łukiem widać korytarz i odległą kratę'],
  ['pielgrzym', 'Pielgrzym', 'Z daleka wziąłem go za człowieka. Opuściłem nawet miecz.', 'Przy świetle latarni widać zgarbioną postać przy pulpicie']
]
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI']
const controls = [
  ['Ruch · wzrok', 'WASD · mysz', 'Lewa · prawa gałka'],
  ['Schowaj · dobądź miecz', 'C', 'Krzyżak ↓'],
  ['Bieg po schowaniu', 'Przytrzymaj Shift', 'Wciśnij L3'],
  ['Skok · kucanie', 'Spacja · Ctrl', 'A · B'],
  ['Interakcja', 'E', 'X'],
  ['Chwyt · puszczenie', 'Przytrzymaj · puść E', 'X · ponownie X'],
  ['Cięcie · garda', 'LPM · PPM', 'RT · LT'],
  ['Ciężki cios', 'Q', 'Y'],
  ['Odskok', 'Spacja', 'A'],
  ['Śledzenie celu', 'Tab', 'R3'],
  ['Sakwa w lochu', 'I', 'Krzyżak ←'],
  ['Leczenie · hartowanie', 'H · U', 'Krzyżak ↑ · →'],
  ['Pauza', 'Esc', 'Menu'],
  ['Porównaj w panelu filtra', 'F1', 'X']
]
function controlsFor(which) {
  get('keys').replaceChildren()
  for (const [action, keyboard, pad] of controls) {
    const dt = document.createElement('dt'), dd = document.createElement('dd')
    dt.textContent = action
    dd.textContent = which === 'keyboard' ? keyboard : pad
    get('keys').append(dt, dd)
  }
  for (const b of document.querySelectorAll('[data-input]')) b.setAttribute('aria-pressed', b.dataset.input === which)
}
for (const b of document.querySelectorAll('[data-input]')) b.onclick = () => controlsFor(b.dataset.input)
controlsFor('keyboard')

let current = 0
function show(index) {
  current = (index + entries.length) % entries.length
  const [file, name, desc, alt] = entries[current]
  get('scene').src = 'assets/' + file + '.png?v=050t5'
  get('scene').alt = alt
  get('title').textContent = get('legend').textContent = name
  get('counter').textContent = roman[current] + ' / VI'
  get('description').textContent = desc
  Array.from(get('dots').children).forEach((b, i) => b.setAttribute('aria-pressed', i === current))
  if (!get('full').hidden) enlarge()
}
entries.forEach((entry, i) => {
  const b = document.createElement('button')
  b.setAttribute('aria-label', entry[1])
  b.onclick = () => show(i)
  get('dots').append(b)
})
for (const b of document.querySelectorAll('[data-step]')) b.onclick = () => show(current + Number(b.dataset.step))
show(0)
const dialog = document.querySelector('dialog'), movie = document.querySelector('video')
function enlarge() {
  movie.hidden = true
  get('full').hidden = false
  get('full').src = get('scene').src
  get('full').alt = get('scene').alt
  if (!dialog.open) dialog.showModal()
}
get('enlarge').onclick = enlarge
get('watch').onclick = e => {
  e.preventDefault()
  get('full').hidden = true
  movie.hidden = false
  dialog.showModal()
  movie.play().catch(() => {})
}
get('close').onclick = () => dialog.close()
dialog.onclose = () => { movie.pause(); get('full').hidden = true }
dialog.onclick = e => { if (e.target === dialog) dialog.close() }
document.addEventListener('keydown', e => {
  if (dialog.open ? !movie.hidden : !get('gallery').contains(e.target)) return
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') show(current + (e.key === 'ArrowLeft' ? -1 : 1))
})
