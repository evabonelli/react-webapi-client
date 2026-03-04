import { createContext, useContext, useState } from "react";

const FilterContext = createContext({});

function FilterProvider({ children }) {
  const [search, setSearch] = useState("");

  return (
    <FilterContext.Provider value={{ search, setSearch }}>
      {children}
    </FilterContext.Provider>
  );
}

function useFilter() {
  return useContext(FilterContext);
}

export { FilterProvider, useFilter };