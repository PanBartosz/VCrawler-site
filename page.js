'use strict'
const get = id => document.getElementById(id)
const entries = [
  ['galeria', 'Pierwsza galeria', 'Pięć luster, pięć twarzy. Wybrałem tę, która odwróciła wzrok. Za plecami usłyszałem zgrzyt zasuwy.', 'Trzy owalne lustra pod oknami galerii'],
  ['odbicie', 'Pod kapturem', 'Stał bokiem. Widzę teraz, że przyciskał palec do ust. Wtedy zdawało mi się, że wskazuje drogę.', 'Zakapturzona postać z dłonią przy twarzy'],
  ['garda', 'Cień', 'Znał każde moje cięcie. Po trzecim odłożyłem ostrze na bok i czekałem, aż pierwszy się poruszy.', 'Pojedynek z rycerzem o pustej przyłbicy'],
  ['zapiski', 'Rachuba kroków', 'Na marginesie planu notuję, co pokazały mi lustra. Dwa razy już rysowałem tę salę. Za każdym razem wejście wypadało gdzie indziej.', 'Ręcznie kreślona mapa i lista zapisków'],
  ['odlew', 'Za progiem', 'Potrąciłem go butem. Brąz zadzwonił na kamieniu i potoczył się pod ścianę. Kiedy starłem nalot, zobaczyłem drobne litery.', 'Dłoń podnosi zaśniedziały gwizdek z posadzki'],
  ['izba', 'Okno', 'W tej izbie pamiętam skrzypienie desek. Za oknem usiadł ptak. Przez chwilę chciałem odpowiedzieć mu tak jak dawniej.', 'Uchylona okiennica i drzwi w mrocznej izbie']
]
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI']
const controls = [
  ['Ruch i widok', 'WASD · mysz / strzałki', 'Lewa i prawa gałka'],
  ['Bieg', 'Shift', 'Przytrzymaj L3'],
  ['Skok · kucanie', 'Spacja · C', 'A · B'],
  ['Pełzanie', 'Przytrzymaj Ctrl', 'Przytrzymaj LB'],
  ['Interakcja', 'E', 'X'],
  ['Pomiń zbliżenie', 'E lub Spacja', 'X lub A'],
  ['Cięcie · blok', 'LPM · PPM', 'RT · LT'],
  ['Sakwa · mapa', 'Tab · M', 'Y · View'],
  ['Zapiski na mapie', 'J', 'Y'],
  ['Dodaj · usuń znak na mapie', 'LPM · PPM', 'A · X'],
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
  get('scene').src = 'assets/' + file + '.png?v=040'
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
