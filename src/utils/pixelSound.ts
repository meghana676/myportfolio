type SoundId = 'click' | 'navigate' | 'achievement' | 'toggle' | 'enter'

let audioCtx: AudioContext | null = null

export function initAudio(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext()
  if (audioCtx.state === 'suspended') void audioCtx.resume()
  return audioCtx
}

function playTone(freq: number, duration: number, type: OscillatorType = 'square', volume = 0.08, delay = 0) {
  if (!audioCtx) return
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.value = volume
  osc.connect(gain)
  gain.connect(audioCtx.destination)
  const t = audioCtx.currentTime + delay
  osc.start(t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + duration)
  osc.stop(t + duration)
}

export function playPixelSound(id: SoundId) {
  if (!audioCtx) return
  switch (id) {
    case 'click':
      playTone(880, 0.06, 'square', 0.06)
      break
    case 'navigate':
      playTone(660, 0.05, 'square', 0.05)
      playTone(880, 0.05, 'square', 0.04, 0.05)
      break
    case 'achievement':
      ;[523, 659, 784, 1047].forEach((f, i) => playTone(f, 0.12, 'square', 0.06, i * 0.08))
      break
    case 'toggle':
      playTone(440, 0.08, 'triangle', 0.07)
      playTone(330, 0.1, 'triangle', 0.05, 0.06)
      break
    case 'enter':
      ;[262, 330, 392, 523, 659].forEach((f, i) => playTone(f, 0.15, 'square', 0.07, i * 0.1))
      break
  }
}
