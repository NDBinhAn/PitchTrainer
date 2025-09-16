import React, { useState, useEffect } from 'react';
import Piano from './components/Piano';
import { playSound, notes } from './sounds';
import './App.css';

function App() {
  const [currentNote, setCurrentNote] = useState(null);
  const [message, setMessage] = useState('');
  const [pitch, setPitch] = useState('');

  const generateRandomNote = () => {
    const randomNote = notes[Math.floor(Math.random() * notes.length)];
    setCurrentNote(randomNote);
    setPitch(randomNote);
    setMessage('');
  };

  const playCurrentNote = () => {
    if (currentNote) {
      playSound(currentNote);
    }
  };

  const handleKeyClick = (note) => {
    if (currentNote) {
      if (note === currentNote) {
        setMessage('Congratulations! You are correct!');
      } else {
        setMessage('Try again!');
      }
    }
  };

  useEffect(() => {
    generateRandomNote();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Pitch Trainer</h1>
        <p className="pitch-display">{pitch.replace('sharp', '#')}</p>
      </header>
      <div className="controls">
        <button onClick={playCurrentNote}>Play Sound</button>
        <button onClick={generateRandomNote}>New Challenge</button>
      </div>
      <p className="message">{message}</p>
      <Piano onKeyClick={handleKeyClick} />
    </div>
  );
}

export default App;