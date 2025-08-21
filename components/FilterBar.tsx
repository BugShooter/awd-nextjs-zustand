/* components/FilterBar.js */
import React, { ChangeEvent } from 'react';
import { useFilterStore } from '../store/useAppStore';

function FilterBar() {
  // Get searchTerm and setSearchTerm from Zustand store
  const searchTerm = useFilterStore((state) => state.searchTerm);
  const setSearchTerm = useFilterStore((state) => state.setSearchTerm);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value); // Updates store state
  };

  console.log('FilterBar rendered');

  return (
    <div style={{ marginTop: '20px' }}>
      <input
        type="text"
        placeholder="Search books..."
        value={searchTerm}
        onChange={handleChange} // Causes re-renders on every keystroke
      />
    </div>
  );
}

export default FilterBar;
