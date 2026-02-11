import { SearchIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import { Button } from "../ui/button";
import Newsgrid from "./Newsgrid";
import { useState } from "react";

const Search = () => {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    console.log(input);
    const value = input.trim();
    if (!value) return;
    setQuery(value); // ← Render Newsgrid with this value
  };

  return (
    <div className="pt-27 px-7">
      <div className="w-[40%] h-20 mx-auto -mb-28">
        <InputGroup>
          <InputGroupInput
            placeholder="Search..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>

          <Button onClick={handleSearch} className="cursor-pointer">
            <SearchIcon />
          </Button>
        </InputGroup>
      </div>

      {/* Render Newsgrid only after clicking */}
      {query ? (
        <Newsgrid key={query} search={true} query={query} />
      ) : (
        <>
          <div className="w-full h-[80vh] flex justify-center items-center animate-fadeIn text-gray-500 text-xl ">
            Start searching <SearchIcon className="mx-4" />
          </div>

          <style>{`
            .animate-fadeIn {
              animation: fadeIn 0.6s ease-in-out;
            }
            @keyframes fadeIn {
              from {
                opacity: 0;
              }
              to {
                opacity: 1;
              }
            }
          `}</style>
        </>
      )}
    </div>
  );
};

export default Search;
