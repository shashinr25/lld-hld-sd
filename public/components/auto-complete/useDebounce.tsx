import { useEffect, useRef } from "react";

export function useDebounce(callback: (...args: any[]) => void, delay: number) {
  let timer = useRef(0);

  useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);

  return function (...args: any[]) {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}
