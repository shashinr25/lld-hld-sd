import { useRef, useEffect } from "react";

export function useDebouncedCallback(
  fn: (...args: any[]) => void,
  delay: number
) {
  const timer = useRef<number>(0);

  const debouncedFn = (...args: any[]) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      fn(...args);
    }, delay);
  };

  useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);

  return debouncedFn;
}

/*
  function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
 */
