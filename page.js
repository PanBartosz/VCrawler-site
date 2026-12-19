'use strict'
const get = id => document.getElementById(id)
const entries = [
  ['combat', 'Wdowa Dzwonnika', 'Podniosłem miecz. W nawie coś poruszyło się z chrzęstem. Kiedy uniosła dłoń, usłyszałem pierwszy dźwięk dzwonka.', 'Postać w pękniętym dzwonie za wzniesioną klingą miecza'],
  ['puzzle', 'Trzy znaki', 'Każdy z krążków uginał się pod palcem. Wróciłem do księgi. Wszystkie trzy znaki były w pieśni.', 'Pulpit z trzema okrągłymi znakami w świetle świecy'],
  ['west', 'Skryptorium', 'Każdy tom na tych półkach to spis zmarłych. Jedna księga leżała otwarta. Atrament na ostatniej stronie był jeszcze mokry.', 'Regały i rozświetlona rozeta nad otwartym rękopisem'],
  ['pack', 'Sakwa', 'Sześć przegródek. W jednej maść, w drugiej łój. Zostawiłem trochę miejsca na osełkę. Przeczuwam, że będzie mi potrzebna.', 'Ekwipunek gracza i rycina flakonu maści'],
  ['east', 'Kostnica', 'Pod czaszkami palił się jeden knot. Gdy pochyliłem się nad sarkofagiem, płomień zadrżał. Ktoś westchnął pod pokrywą.', 'Czaszki w ściennych wnękach i świeca na sarkofagu'],
  ['atlas', 'Ślady atramentu', 'Rysuję tylko to, co widziałem. Każdy korytarz odmierzam krokami. Odkąd dotarłem do krypty, wciąż liczę o jeden za dużo.', 'Mapa na pergaminie z rysunkiem dzwonu i oznaczeniem drogi']
]
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI']
const controls = [
  ['Ruch i widok', 'WASD · mysz / strzałki', 'Lewa i prawa gałka'],
  ['Bieg', 'Shift', 'Przytrzymaj L3'],
  ['Skok · kucanie', 'Spacja · C', 'A · B'],
  ['Pełzanie', 'Przytrzymaj Ctrl', 'Przytrzymaj LB'],
  ['Interakcja', 'E', 'X'],
  ['Cięcie · blok', 'LPM · PPM', 'RT · LT'],
  ['Sakwa · mapa', 'Tab · M', 'Y · View'],
  ['Latarnia · leczenie', 'F · Q', 'Krzyżak ↑ · ↓'],
  ['Użyj · wyrzuć z sakwy', 'Enter · D', 'A · X'],
  ['Strony księgi', '← · →', 'LB · RB'],
  ['Raster', 'F1', 'R3'],
  ['Pauza · powrót', 'Esc', 'Menu · B']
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
  get('scene').src = 'assets/' + file + '.png'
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
