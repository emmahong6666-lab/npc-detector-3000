let audioContext;
let masterGain;
let chordTimer;
let chordIndex = 0;

const chords = [
  [146.83, 220, 293.66],
  [130.81, 196, 261.63],
  [164.81, 246.94, 329.63],
  [110, 164.81, 220],
];

function playChord() {
  const now = audioContext.currentTime;
  const chord = chords[chordIndex % chords.length];
  chordIndex += 1;

  chord.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = index === 1 ? "triangle" : "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.035, now + 0.8);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 4.6);
    oscillator.connect(gain).connect(masterGain);
    oscillator.start(now);
    oscillator.stop(now + 4.8);
  });
}

export async function startMusic() {
  if (!audioContext) {
    audioContext = new AudioContext();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.28;
    masterGain.connect(audioContext.destination);
  }
  await audioContext.resume();
  if (!chordTimer) {
    playChord();
    chordTimer = window.setInterval(playChord, 4200);
  }
}

export async function stopMusic() {
  if (!audioContext) return;
  window.clearInterval(chordTimer);
  chordTimer = undefined;
  await audioContext.suspend();
}

export function isMusicPlaying() {
  return Boolean(chordTimer);
}
