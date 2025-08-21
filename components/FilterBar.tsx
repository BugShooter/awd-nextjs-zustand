/* components/FilterBar.js */
import React, { ChangeEvent, useRef } from 'react';
import { useFilterStore } from '../store/useAppStore';

function FilterBar() {
  // Get searchTerm and setSearchTerm from Zustand store
  const searchTerm = useFilterStore((state) => state.searchTerm);
  const setSearchTerm = useFilterStore((state) => state.setSearchTerm);
  const inputRef = useRef<HTMLInputElement | null>(null);
  // Timer reference to handle debouncing
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const animationDiv = document.querySelector('.animation') as HTMLDivElement;
    if (timerRef.current) {
      clearTimeout(timerRef.current); // Clear previous timer
      if (animationDiv) {
        animationDiv.style.animation = 'none';
        animationDiv.style.display = 'block';
        animationDiv.getBoundingClientRect(); // Trigger reflow
        animationDiv.style.animation = 'shrink 3s linear';
      }
    }

    timerRef.current = setTimeout(() => {
      if (animationDiv) {
        animationDiv.style.display = 'none';
      }
      setSearchTerm(e.target.value); // Updates store state after 3 seconds
    }, 3000);
  };
  const onBlur = () => {
    const animationDiv = document.querySelector('.animation') as HTMLDivElement;
    if (animationDiv) {
      animationDiv.style.display = 'none';
    }
    const value = inputRef.current?.value || '';
    setSearchTerm(value);
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const animationDiv = document.querySelector('.animation') as HTMLDivElement;
      if (animationDiv) {
        animationDiv.style.display = 'none';
      }
      const value = inputRef.current?.value || '';
      setSearchTerm(value);
    }
  };

  console.log('FilterBar rendered');

  return (
    <div style={{ marginTop: '20px' }}>
      <style>{`
        .filter-bar {
          position: relative;
          display: inline-block;
        }
        .animation {
          position: absolute;
          bottom: -3px;
          left: 0;
          right: 0;
          display: none;
          height: 1px;
          background: black;
          width: 100%;
        }
        @keyframes shrink {
          from { width: 100%; }
          to   { width: 0%; }
        }
      `}</style>
      <div className="filter-bar">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search books..."
          defaultValue={searchTerm}
          onChange={handleChange}
          onBlur={onBlur}
          onKeyDown={onKeyDown}
        />
        {/* line under input that appears and make shorter from 100% to 0% in 3 seconds after timer reset */}
        <div className="animation" />
      </div>
    </div>
  );
}

export default FilterBar;
