import React from 'react';
import { useTimer } from './hooks/useTimer'; // Hypothetical import

function TimerComponent() {
  const { start, stop, reset, isRunning, seconds } = useTimer();

  return (
    <div>
      <h1>{seconds}</h1>
      <h3>Timer is running </h3>
      <button onClick={start} >Start</button>
      <button onClick={stop} >Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default TimerComponent;
