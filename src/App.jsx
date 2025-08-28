import "./App.css";
import { useEffect, useRef, useState } from "react";

// eslint-disable-next-line react/prop-types
function Pad({ keyTrigger, id, url, setDisplay, volume, power }) {
  const audioRef = useRef(null);
  const [active, setActive] = useState(false);

  function playSound() {
    if (!power) return;
    audioRef.current.currentTime = 0;
    audioRef.current.volume = volume / 100;
    audioRef.current.play();
    setDisplay(id);
    setActive(true);
    setTimeout(() => setActive(false), 100);
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key.toUpperCase() == keyTrigger) playSound();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <div
      className={`drum-pad ${active ? "active" : ""}`}
      id={id}
      onClick={playSound}
    >
      {keyTrigger}
      <audio className="clip" id={keyTrigger} src={url} ref={audioRef}></audio>
    </div>
  );
}

function App() {
  const drumPads = [
    {
      keyTrigger: "Q",
      id: "Heater 1",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-1.mp3",
    },
    {
      keyTrigger: "W",
      id: "Heater 2",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-2.mp3",
    },
    {
      keyTrigger: "E",
      id: "Heater 3",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-3.mp3",
    },
    {
      keyTrigger: "A",
      id: "Heater 4",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-4_1.mp3",
    },
    {
      keyTrigger: "S",
      id: "Clap",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-6.mp3",
    },
    {
      keyTrigger: "D",
      id: "Open HH",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Dsc_Oh.mp3",
    },
    {
      keyTrigger: "Z",
      id: "Kick n' Hat",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Kick_n_Hat.mp3",
    },
    {
      keyTrigger: "X",
      id: "Kick",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/RP4_KICK_1.mp3",
    },
    {
      keyTrigger: "C",
      id: "Closed HH",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Cev_H2.mp3",
    },
  ];
  const [power, setPower] = useState(true);
  const timeoutRef = useRef(null);
  const [display, setDisplay] = useState("");
  const [volume, setVolume] = useState(50);

  return (
    <div id="drum-machine">
      <label className="switch">
        <input
          type="checkbox"
          checked={power}
          onChange={() => setPower(!power)}
        />
      </label>
      <div id="pads">
        {drumPads.map((obj) => (
          <Pad
            keyTrigger={obj.keyTrigger}
            id={obj.id}
            url={obj.url}
            key={obj.id}
            setDisplay={setDisplay}
            volume={volume}
            power={power}
          />
        ))}
      </div>

      <div id="controls">
        <div id="display">{power ? display : "Power Off"}</div>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={volume}
          disabled={!power}
          onChange={(e) => {
            setVolume(e.target.value);
            setDisplay(`Volume: ${e.target.value}`);
            if (timeoutRef.current) clearInterval(timeoutRef.current);
            timeoutRef.current = setTimeout(() => setDisplay(""), 500);
          }}
        />
      </div>
    </div>
  );
}

export default App;
