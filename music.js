const track = document.getElementById('soundtrack')
const musicButton = document.getElementById('music-toggle')
const musicLabel = document.getElementById('music-label')
const volume = document.getElementById('volume')
function setVolume() {
  track.volume = Number(volume.value) / 100
  track.muted = volume.value === '0'
  volume.setAttribute('aria-valuetext', volume.value + '%')
}
volume.oninput = setVolume
setVolume()
function showMusicState(label, playing = false) {
  musicLabel.textContent = label
  musicButton.setAttribute('aria-label', label + ' music')
  musicButton.classList.toggle('playing', playing)
  volume.hidden = !playing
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
