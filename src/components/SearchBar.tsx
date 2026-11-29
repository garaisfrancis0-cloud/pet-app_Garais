import React, { useState } from 'react';
import type { BreedOption } from '../services/petApi';

interface SearchBarProps {
  breeds: BreedOption[];
  onSelectBreed: (breed: BreedOption) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  breeds,
  onSelectBreed,
  isLoading,
}) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const matches = breeds
    .filter((b: BreedOption) =>
      b.displayName.toLowerCase().includes(query.toLowerCase())
    )
    .slice(0, 8);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const exact = breeds.find(
      (b: BreedOption) =>
        b.displayName.toLowerCase() === query.trim().toLowerCase()
    );
    if (exact) {
      onSelectBreed(exact);
      setOpen(false);
    } else if (matches.length > 0) {
      onSelectBreed(matches[0]);
      setQuery(matches[0].displayName);
      setOpen(false);
    }
  };

  const handlePick = (breed: BreedOption) => {
    setQuery(breed.displayName);
    setOpen(false);
    onSelectBreed(breed);
  };

  return (
    <div className="search-box">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          className="search-input"
          placeholder="Search a dog breed..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          aria-label="Search a dog breed"
        />
        <button type="submit" className="search-btn" disabled={isLoading}>
          {isLoading ? 'Fetching...' : 'Fetch'}
        </button>
      </form>

      {open && query.trim() !== '' && matches.length > 0 && (
        <ul className="dropdown">
          {matches.map((breed: BreedOption) => (
            <li key={breed.key}>
              <button
                type="button"
                className="dropdown-item"
                onClick={() => handlePick(breed)}
              >
                {breed.displayName}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;