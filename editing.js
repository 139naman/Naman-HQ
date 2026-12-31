const root = document.documentElement
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)')
function buildFilmstrip(images) {
  const strip = document.querySelector('.strip')
  if (!images.length) {
    strip.parentElement.hidden = true
    return
  }
  const row = strip.firstElementChild
  // Both halves must span at least one viewport, even with just one photo.
  for (let i = 0; i < Math.ceil(6 / images.length); i++) {
    for (const {image, frame} of images) {
      const cell = document.createElement('i')
      if (image) cell.style.backgroundImage = 'url("' + image + '")'
      else {
        cell.className = 'still'
        cell.dataset.frame = frame
      }
      row.append(cell)
    }
  }
  strip.style.setProperty('--film-length', row.childElementCount / 6)
  strip.append(row.cloneNode(true))
}
buildFilmstrip(window.hqContent.filmstrip)

const modeButtons = document.querySelectorAll('[data-style]')
function setLook(look) {
  root.dataset.look = look
  modeButtons.forEach(button => button.setAttribute('aria-pressed', button.dataset.style === look))
}
modeButtons.forEach(button => button.onclick = () => {
  setLook(button.dataset.style)
  try { localStorage.setItem('editor-look', button.dataset.style) } catch {}
})
try { if (localStorage.getItem('editor-look') === 'minimal') setLook('minimal') } catch {}

function setIcon(button, id, label) {
  button.querySelector('use').setAttribute('href', '#' + id)
  button.setAttribute('aria-label', label)
  button.title = label
}
const motion = document.querySelector('.motion')
motion.onclick = () => {
  const paused = root.classList.toggle('paused')
  setIcon(motion, paused ? 'play' : 'pause', (paused ? 'Resume' : 'Pause') + ' background motion')
}

const ruler = document.querySelector('.ruler')
const timecode = ruler.querySelector('span')
function scrollTimeline() {
  const progress = Math.max(0, Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight)))
  ruler.style.setProperty('--progress', progress * 100 + '%')
  // A one-minute scroll timeline at 24 frames per second.
  const frames = Math.round(progress * 1440)
  timecode.textContent = [0, Math.floor(frames / 1440), Math.floor(frames / 24) % 60, frames % 24]
    .map(value => String(value).padStart(2, '0')).join(':')
}
addEventListener('scroll', scrollTimeline, {passive: true})
addEventListener('resize', scrollTimeline)
addEventListener('load', scrollTimeline)
scrollTimeline()

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('reveal')
      reveal.unobserve(entry.target)
    }
  })
  document.querySelectorAll('.heading, .plan, .principles article, .tool, #contact .wrap')
    .forEach(item => reveal.observe(item))
}
document.querySelectorAll('.plan, .tool, .magnet').forEach(item => {
  item.onpointermove = event => {
    if (event.pointerType !== 'mouse' || motionPreference.matches || root.classList.contains('paused')) return
    const box = item.getBoundingClientRect()
    const x = event.clientX - box.left, y = event.clientY - box.top
    if (item.classList.contains('magnet')) {
      item.style.transform = 'translate(' + (x - box.width / 2) * .065 + 'px,' + (y - box.height / 2) * .16 + 'px)'
    } else {
      item.style.setProperty('--mx', x + 'px')
      item.style.setProperty('--my', y + 'px')
    }
  }
  item.onpointerleave = () => {
    item.style.removeProperty('transform')
    item.style.removeProperty('--mx')
    item.style.removeProperty('--my')
  }
})

// The silent concept sequences always use the original artwork.
function createSequence(player, creative) {
  const order = creative ? [1, 3, 4, 3, 1, 4] : [0, 2, 5]
  const shotLength = 9 / order.length
  const captions = {1:'RUSH', 3:'FLOW', 4:'RISE'}
  const still = () => {
    const node = document.createElement('div')
    node.className = 'still'
    return node
  }
  const raw = still(), edit = still(), next = still()
  const title = document.createElement('div')
  title.className = 'title-card'
  player.querySelector('.before').append(raw)
  player.querySelector('.after').append(edit, next, title)
  return seconds => {
    const shot = Math.min(order.length - 1, Math.floor(seconds / shotLength))
    const inShot = seconds / shotLength - shot
    raw.dataset.frame = edit.dataset.frame = order[shot]
    next.dataset.frame = order[(shot + 1) % order.length]
    const mix = shot === order.length - 1 ? 0 : Math.max(0, (inShot - .75) * 4)
    if (creative) {
      title.textContent = captions[order[shot]]
      title.style.opacity = Math.min(1, inShot * 10, (1 - inShot) * 5)
      title.style.transform = motionPreference.matches ? '' : 'translateY(' + Math.max(0, (.2 - inShot) * 80) + '%)'
      next.style.clipPath = 'inset(0 ' + (100 - 100 * mix * mix) + '% 0 0)'
    } else {
      next.style.opacity = mix
    }
  }
}

function clock(seconds) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}

function setupFullscreen(player) {
  const button = player.querySelector('.full')
  function reflect(active) {
    setIcon(button, active ? 'shrink' : 'expand', (active ? 'Exit' : 'Enter') + ' fullscreen')
  }
  document.addEventListener('fullscreenchange', () => reflect(document.fullscreenElement === player))
  function expand(active) {
    // In-page theatre mode for browsers without element fullscreen.
    player.classList.toggle('expanded', active)
    reflect(active)
    button.focus({preventScroll:true})
  }
  button.onclick = async () => {
    if (player.classList.contains('expanded')) return expand(false)
    if (document.fullscreenElement === player) return document.exitFullscreen()
    if (document.fullscreenEnabled) {
      try { await player.requestFullscreen(); return } catch {}
    }
    expand(true)
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && player.classList.contains('expanded')) expand(false)
  })
}

let activePlayer
document.addEventListener('visibilitychange', () => {
  if (document.hidden) activePlayer?.()
})
addEventListener('pagehide', () => activePlayer?.())

function comparison(container, sources) {
  const player = document.querySelector('#comparison').content.firstElementChild.cloneNode(true)
  const find = selector => player.querySelector(selector)
  const split = find('.split'), seek = find('.seek'), play = find('.play'), sound = find('.sound')
  const status = find('.status'), elapsed = find('.elapsed')
  container.querySelector('.mount').replaceChildren(player)
  player.setAttribute('role','group')
  player.setAttribute('aria-label',container.querySelector('h3').textContent + ' comparison')
  setupFullscreen(player)
  split.oninput = () => {
    player.style.setProperty('--split', split.value + '%')
    split.setAttribute('aria-valuetext', split.value + '% before, ' + (100 - split.value) + '% after')
  }
  split.oninput()
  // Make the divider track the pointer precisely, even near the two edges.
  function drag(event) {
    const area = split.getBoundingClientRect()
    split.value = (event.clientX - area.left) * 100 / area.width
    split.oninput()
  }
  split.onpointerdown = event => {
    event.preventDefault()
    split.focus({preventScroll:true})
    split.setPointerCapture(event.pointerId)
    drag(event)
  }
  split.onpointermove = event => { if (split.hasPointerCapture(event.pointerId)) drag(event) }

  const clips = []
  let render, duration, position = 0, started, animation, playing = false, request = 0
  function show(seconds) {
    position = Math.min(duration, Math.max(0, seconds))
    seek.value = position
    elapsed.textContent = clock(position)
    seek.setAttribute('aria-valuetext', clock(position) + ' of ' + clock(duration))
    render?.(position)
  }
  function ready(seconds) {
    duration = seconds
    seek.max = duration
    find('.length').textContent = clock(duration)
    play.disabled = seek.disabled = false
    show(0)
  }
  function jump(seconds) {
    show(seconds)
    started = performance.now() - position * 1000
    clips.forEach(video => video.currentTime = position)
  }
  function pause() {
    request++
    playing = false
    if (activePlayer === pause) activePlayer = null
    cancelAnimationFrame(animation)
    clips.forEach(video => video.pause())
    setIcon(play, 'play', 'Play comparison')
  }
  function tick() {
    if (!playing) return
    const [before, after] = clips
    if (before) {
      // Use the before clip as the master clock and correct drift after buffering.
      if (before.ended || after.ended) { show(duration); pause(); return }
      if (Math.abs(after.currentTime - before.currentTime) > .08 && !after.seeking) {
        after.currentTime = before.currentTime
      }
      show(before.currentTime)
    } else {
      show((performance.now() - started) / 1000)
    }
    if (position >= duration) pause()
    else animation = requestAnimationFrame(tick)
  }
  play.onclick = async () => {
    if (playing) return pause()
    activePlayer?.()
    activePlayer = pause
    if (position >= duration) jump(0)
    playing = true
    started = performance.now() - position * 1000
    setIcon(play, 'pause', 'Pause comparison')
    if (clips.length) {
      const currentRequest = ++request
      try {
        status.textContent = ''
        await Promise.all(clips.map(video => video.play()))
        if (currentRequest !== request) return
      } catch {
        if (currentRequest === request) {
          pause()
          status.textContent = 'Playback interrupted. Try playing again or check the video format.'
        }
        return
      }
    }
    tick()
  }
  seek.oninput = () => jump(Number(seek.value))

  if (!sources) {
    render = createSequence(player, container.dataset.styleName === 'creative')
    ready(9)
    status.textContent = 'Concept preview · Silent'
    document.querySelector('.preview-note').hidden = false
    return
  }

  play.disabled = seek.disabled = true
  status.textContent = 'Loading comparison…'
  let audio = 0
  const level = find('.level')
  const labels = ['Muted', 'Before', 'After']
  function updateSound() {
    const volume = Number(level.value) / 100
    clips.forEach((video, i) => {
      video.volume = volume
      video.muted = !volume || audio !== i + 1
    })
    find('.percent').textContent = level.value + '%'
    level.setAttribute('aria-valuetext',level.value + '%')
    sound.textContent = labels[audio]
    const action = 'Audio: ' + labels[audio] + '. Switch to ' + labels[(audio + 1) % 3]
    sound.setAttribute('aria-label', action)
    sound.title = action
  }
  level.oninput = updateSound
  sound.onclick = () => { audio = (audio + 1) % 3; updateSound() }
  for (const side of ['before','after']) {
    const video = document.createElement('video')
    video.playsInline = true
    video.muted = true
    video.preload = 'metadata'
    video.setAttribute('aria-label', side + ' footage')
    clips.push(video)
    find('.' + side).append(video)
    video.onloadedmetadata = () => {
      if (duration || !clips.every(v => !v.error && Number.isFinite(v.duration) && v.duration > 0)) return
      player.classList.toggle('vertical', clips[0].videoHeight > clips[0].videoWidth)
      ready(Math.min(...clips.map(v => v.duration)))
      find('.mix').hidden = false
      updateSound()
      status.textContent = ''
    }
    video.onerror = () => {
      pause()
      play.disabled = seek.disabled = true
      find('.mix').hidden = true
      status.textContent = 'This comparison is unavailable. Please check the video files.'
    }
    video.src = sources[side]
  }
}

document.querySelectorAll('.example').forEach((example, index) => {
  const sample = window.hqContent.samples[index]
  comparison(example, sample.before && sample.after ? sample : null)
})
