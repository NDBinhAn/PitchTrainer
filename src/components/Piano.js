import React from 'react';
import { playSound } from '../sounds';
import '../styles/Piano.css';

const Piano = ({ onKeyClick }) => {
  const handleKeyClick = (note) => {
    playSound(note);
    onKeyClick(note);
  };

  const pianoKeys = [
    { note: 'C4', color: 'white', label: 'C4' },
    { note: 'Csharp4', color: 'black', label: 'C#4' },
    { note: 'D4', color: 'white', label: 'D4' },
    { note: 'Dsharp4', color: 'black', label: 'D#4' },
    { note: 'E4', color: 'white', label: 'E4' },
    { note: 'F4', color: 'white', label: 'F4' },
    { note: 'Fsharp4', color: 'black', label: 'F#4' },
    { note: 'G4', color: 'white', label: 'G4' },
    { note: 'Gsharp4', color: 'black', label: 'G#4' },
    { note: 'A4', color: 'white', label: 'A4' },
    { note: 'Asharp4', color: 'black', label: 'A#4' },
    { note: 'B4', color: 'white', label: 'B4' },
    { note: 'C5', color: 'white', label: 'C5' },
  ];

  return (
    <div className="piano">
      {pianoKeys.map((key) => (
        <div
          key={key.note}
          className={`key ${key.color}`}
          onClick={() => handleKeyClick(key.note)}
        >
          {key.label}
        </div>
      ))}
    </div>
  );
};

export default Piano;