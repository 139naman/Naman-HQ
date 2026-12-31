const find = selector => document.querySelector(selector)
const theme = find('#theme')
const reader = find('#reader')
const journal = find('#journal')
const entries = find('#entries')
const topics = [...document.querySelectorAll('nav button')]
const search = find('.search input')
const pageTitle = document.title

function setTheme(night) {
  document.documentElement.classList.toggle('night', night)
  theme.setAttribute('aria-pressed', night)
  theme.title = night ? 'Use light paper' : 'Use night mode'
}
try { setTheme(localStorage.getItem('scene') === 'night') } catch { setTheme(false) }
theme.onclick = () => {
  const night = theme.getAttribute('aria-pressed') !== 'true'
  setTheme(night)
  try { localStorage.setItem('scene', night ? 'night' : 'day') } catch {}
}
if (reader) {
const notes = [...reader.querySelectorAll('article')]
find('#size').onclick = event => {
  const large = reader.classList.toggle('large')
  event.currentTarget.setAttribute('aria-pressed', large)
}

const title = note => note.querySelector('h1').textContent
// The article markup supplies the index, search text and permanent links.
for (const note of notes) {
  const link = document.createElement('a')
  link.className = 'entry'
  link.href = '#' + note.dataset.slug
  link.dataset.topic = note.dataset.topic
  link.innerHTML = '<svg aria-hidden="true"><use/></svg><div><h2></h2><p></p></div><span class="topic"></span><span class="arrow" aria-hidden="true">→</span>'
  link.querySelector('use').setAttribute('href', '#' + note.dataset.topic.toLowerCase())
  link.querySelector('h2').textContent = title(note)
  link.querySelector('p').textContent = note.dataset.summary
  link.querySelector('.topic').textContent = note.dataset.topic
  entries.append(link)
}
let activeTopic = topics[0]
function filter() {
  const query = search.value.toLowerCase().trim()
  topics.forEach(button => button.setAttribute('aria-pressed', button === activeTopic))
  notes.forEach((note, index) => {
    const matchesTopic = activeTopic === topics[0] || note.dataset.topic === activeTopic.textContent
    const text = note.dataset.topic + ' ' + note.dataset.summary + ' ' + note.textContent
    entries.children[index].hidden = !matchesTopic || !text.toLowerCase().includes(query)
  })
  find('#empty').hidden = Boolean(entries.querySelector('a:not([hidden])'))
}
for (const button of topics) button.onclick = () => { activeTopic = button; filter() }
search.oninput = filter
if (notes.length) find('#empty button').onclick = () => {
  search.value = ''
  topics[0].click()
  search.focus()
}

function route() {
  const index = notes.findIndex(note => '#' + note.dataset.slug === location.hash)
  const current = notes[index]
  reader.hidden = !current
  journal.hidden = Boolean(current)
  document.title = current ? title(current) + ' | Naman Sharma' : pageTitle
  if (current) {
    notes.forEach(note => note.hidden = note !== current)
    const next = notes[(index + 1) % notes.length]
    find('#next').href = '#' + next.dataset.slug
    find('#next').textContent = 'Next · ' + title(next) + ' →'
    find('#reply').href = 'mailto:139naman@gmail.com?subject=' + encodeURIComponent('Re: ' + title(current))
    current.querySelector('h1').tabIndex = -1
    current.querySelector('h1').focus({preventScroll:true})
    window.scrollTo(0,0)
  } else if (location.hash === '#all') {
    activeTopic.focus({preventScroll:true})
    find('.toolbar').scrollIntoView()
  }
}
find('.reading-bar').hidden = find('.reading-end').hidden = false
addEventListener('hashchange', route)
filter()
route()
}
