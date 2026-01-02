import { useEffect, useState } from "react";

// export function useDebounce(query: string, delay: number) {
export function useDebounce<T>(query: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(query);
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(query)
        }, delay)

        return () => clearTimeout(timer)
    }, [query, delay])

    return debouncedValue;
}
