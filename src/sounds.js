const notes = [
  'C4',
  'Csharp4',
  'D4',
  'Dsharp4',
  'E4',
  'F4',
  'Fsharp4',
  'G4',
  'Gsharp4',
  'A4',
  'Asharp4',
  'B4',
  'C5',
];

const sounds = notes.reduce((acc, note) => {
  acc[note] = new Audio(`${process.env.PUBLIC_URL}/sounds/${note}.mp3`);
  return acc;
}, {});

export const playSound = (note) => {
  const sound = sounds[note];
  if (sound) {
    sound.currentTime = 0;
    sound.play().catch(error => {
      console.error(`Could not play sound for ${note}:`, error);
    });
  }
};

export { notes };