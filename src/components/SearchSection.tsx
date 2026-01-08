import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function SearchSection({ query, setQuery, searchAnime, clear }) {

  const [debouncedQuery, setDebouncedQuery] = useState("");

    useEffect(() => {
      const timer = setTimeout(() => {
        setDebouncedQuery(query);
      }, 300); // debounce delay

      return () => clearTimeout(timer);
    }, [query]);

      useEffect(() => {
        if (!debouncedQuery) return;
        searchAnime(debouncedQuery);
      }, [debouncedQuery]);

  return (
    <div className="mt-10 flex gap-3 justify-center">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search anime..."
        className="max-w-md"
      />
      <Button onClick={()=>{
        clear()
      }}>Clear results</Button> 
    </div>
  );
}
