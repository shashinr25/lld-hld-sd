import React, { useEffect, useState } from 'react';
import { useDebouncedCallback } from './useDebounce';
import axios from 'axios';

function AutoSearch() {
    const [query, setQuery] = useState('');
    const [data, setData] = useState({});

    const URL = 'https://dummyjson.com/recipes/search?q=';

    const fetchData = (debouncedQuery: string) => {
        axios.get(`${URL}${debouncedQuery}`)
        .then((result) => {
            if(result.data) {
                setData(result.data);
            }
        }).catch((error) => {
            console.error(error)
        })
    }

    const debouncedFetchData = useDebouncedCallback(fetchData, 500);

    let searchQuery = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value)
        debouncedFetchData(value);
    }

    return (
        <>
            <input onChange={(e) => searchQuery(e)}/>
        </>
    )
}

export default AutoSearch;