import React, { useRef } from "react";

import "../css/SearchBar.css";

export default function SearchBar({
  search,
  setSearch,
  onSearch,
}) {

  const inputRef = useRef(null);

  const handleSubmit = (event) => {

    event.preventDefault();

    onSearch();
  };

  const focusInput = () => {

    inputRef.current?.focus();
  };

  return (
    <form
      className="search-box"
      onSubmit={handleSubmit}
    >

      <input
        ref={inputRef}
        type="text"
        value={search}
        onChange={(event) =>
          setSearch(event.target.value)
        }
        placeholder="Search food... e.g. Chicken Biryani"
      />

      <button
        type="submit"
        aria-label="Search"
      >
        🔍
      </button>

      <button
        type="button"
        className="focus-button"
        onClick={focusInput}
        aria-label="Focus search"
      >
        ✨
      </button>

    </form>
  );
}