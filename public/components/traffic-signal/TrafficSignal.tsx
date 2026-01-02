import { useState, useEffect, useRef } from "react";
import "./index.less";

/*
1. Do not focus on HTML or CSS
2. Increament/decreament LIGHT_INDEX variable to switch the lights.
3. Switching lights would happen in every 10 seconds.
4. Hint, take advange of useEffect and useRef.
*/

// let LIGHT_INDEX = 0; //0->red, 1->yellow, 2->green

function TrafficSignal() {
  /* const [timer, setTimer] = useState(5);
  const [lightIndex, setLightIndex] = useState(LIGHT_INDEX);

  useEffect(() => {
      const timerVal = setInterval(() => {
          setTimer((prev) => {
              if (prev === 1) {
                  return 5;
              }
              return prev - 1;
          })
      }, 1000);

      return () => clearInterval(timerVal);
  }, []);

  useEffect(() => {
      if (timer === 5) {
          setLightIndex((prev) => {
              if (prev === 0) return 1;
              if (prev === 1) return 2;
              return 0;
          });
      }
  }, [timer]); */
  
   const [timer, setTimer] = useState(5);
  const [lightIndex, setIndex] = useState(0);

  const timerRef = useRef(5);
  const indexRef = useRef(0);
  const intervalRef = useRef(0);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (timerRef.current === 1) {
        timerRef.current = 5;

        // change light
        if (indexRef.current === 0) indexRef.current = 1;
        else if (indexRef.current === 1) indexRef.current = 2;
        else indexRef.current = 0;

        setIndex(indexRef.current);
      } else {
        timerRef.current -= 1;
      }

      setTimer(timerRef.current);
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <>
      <div className="traffic-signals">
        <div className={`light ${lightIndex === 0 && "red"}`}></div>
        <div className={`light ${lightIndex === 1 && "yellow"}`}></div>
        <div className={`light ${lightIndex === 2 && "green"}`}></div>
      </div>
      <h1 className="counter"> {timer} </h1>
    </>
  );
}

export default TrafficSignal;
