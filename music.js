const track = document.getElementById('soundtrack')
const musicButton = document.getElementById('music-toggle')
const musicLabel = document.getElementById('music-label')
const volume = document.getElementById('volume')
const muteButton = document.getElementById('mute')
let lastVolume = volume.value
function setMuted(muted) {
  track.muted = muted
  if (!muteButton) return
  muteButton.classList.toggle('muted', muted)
  muteButton.title = muted ? 'Unmute lo-fi' : 'Mute lo-fi'
  muteButton.setAttribute('aria-label', muteButton.title)
}
function setVolume() {
  track.volume = Number(volume.value) / 100
  if (track.volume > 0) lastVolume = volume.value
  setMuted(track.volume === 0)
  volume.setAttribute('aria-valuetext', volume.value + '%')
}
if (muteButton) muteButton.onclick = () => {
  if (track.volume === 0) {
    volume.value = lastVolume
    setVolume()
  } else setMuted(!track.muted)
}
volume.oninput = setVolume
setVolume()
function showMusicState(label, playing = false) {
  musicLabel.textContent = label
  musicButton.setAttribute('aria-label', label + ' music')
  musicButton.classList.toggle('playing', playing)
  volume.hidden = !playing
  if (muteButton) muteButton.hidden = !playing
}
track.onplaying = () => showMusicState('Pause lo-fi', true)
track.onpause = () => showMusicState('Play lo-fi')
musicButton.onclick = async () => {
  if (!track.paused) return track.pause()
  try {
    if (track.error) track.load()
    await track.play()
  } catch (error) {
    if (error.name !== 'AbortError') showMusicState('Retry lo-fi')
  }
}
