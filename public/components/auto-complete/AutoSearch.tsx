import React, { useState, useEffect } from "react";
import { useDebounce } from "./useDebounce";
import axios from "axios";
import "./index.less";

interface Recipe {
  name: string;
}

function AutoComplete() {
  const [search, setSearch] = useState("");
  const [data, setData] = useState<Recipe[]>([]);
  const [displayResults, setDisplayResults] = useState(false);
  const [cache, setCache] = useState<{ [key: string]: Recipe[] }>({});

  const URL = "https://dummyjson.com/recipes/search?q=";

  let fetchData = (query: string) => {
    if (cache[query]) {
      console.log("Cached data", query);
      return setData(cache[query]);
    }
    axios.get(`${URL}${query}`).then((result) => {
      setData(result?.data?.recipes || []);
      setCache((prevCache) => {
        return { ...prevCache, [query]: result?.data?.recipes };
      });
    });
  };

  const debounceFetch = useDebounce(fetchData, 500);

  let handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    console.log(value);
    debounceFetch(value);
  };

  return (
    <div className="autocomplete-container">
      <h4> Auto Complete Search bar</h4>
      <input
        id="autocomplete-input"
        type="text"
        value={search}
        onChange={(e) => handleSearch(e)}
        onFocus={() => setDisplayResults(true)}
        onBlur={() => setDisplayResults(false)}
      />
      {displayResults && data.length > 0 && (
        <div className="search-results-container">
          {data.map((d) => {
            return (
              <span className="search-result" key={d.name}>
                {d.name}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AutoComplete;
