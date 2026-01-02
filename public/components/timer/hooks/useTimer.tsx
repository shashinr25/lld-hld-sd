import { useState, useRef, useEffect } from 'react';

interface Props {
    start: () => void;
    stop: () => void;
    reset: () => void;
    isRunning: boolean;
    seconds: number;
}
export function useTimer():Props {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef<number | null>(null);
    let start = () => {
        if(intervalRef.current) return;
        setIsRunning(true);
        intervalRef.current = setInterval(() => {
            setSeconds(prev => prev+1)
        }, 1000)
    }

    let stop = () => {
        if(intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
            setIsRunning(false);
        }
    }

    let reset = () => {
        stop();
        setSeconds(0)
    }

    useEffect(() => {
        return () => {
            if(intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }
    }, [])
    return { start, stop, reset, isRunning, seconds }
}