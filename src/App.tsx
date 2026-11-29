import { useEffect, useState } from 'react';
import './App.css';
import { PetCard } from './components/PetCard';
import { SearchBar } from './components/SearchBar';
import {
  fetchAllBreeds,
  fetchPetPhoto,
  type BreedOption,
} from './services/petApi';
import type { PetInfo } from './types/pet';

export function App() {
  const [breeds, setBreeds] = useState<BreedOption[]>([]);
  const [selectedBreed, setSelectedBreed] = useState<BreedOption | null>(null);
  const [currentPet, setCurrentPet] = useState<PetInfo | null>(null);
  const [aspinPhotoIndex, setAspinPhotoIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function init() {
      setIsLoading(true);
      try {
        const list = await fetchAllBreeds();
        setBreeds(list);
        const first =
          list.find((b: BreedOption) => b.key === 'beagle') || list[0];
        if (first) {
          setSelectedBreed(first);
          const info = await fetchPetPhoto(first, 0);
          setCurrentPet(info);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load breeds.');
      } finally {
        setIsLoading(false);
      }
    }
    init();
  }, []);

  const handleSelectBreed = async (breed: BreedOption) => {
    setError(null);
    setIsLoading(true);
    setSelectedBreed(breed);
    try {
      setAspinPhotoIndex(0);
      const info = await fetchPetPhoto(breed, 0);
      setCurrentPet(info);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not fetch breed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewPhoto = async () => {
    const targetBreed =
      selectedBreed ||
      (currentPet
        ? { key: currentPet.breedKey, displayName: currentPet.displayName }
        : null);

    if (!targetBreed) return;

    setError(null);
    setIsLoading(true);
    try {
      if (targetBreed.key === 'aspin') {
        const nextIdx = aspinPhotoIndex + 1;
        setAspinPhotoIndex(nextIdx);
        const info = await fetchPetPhoto(targetBreed, nextIdx);
        setCurrentPet(info);
      } else {
        const info = await fetchPetPhoto(targetBreed);
        setCurrentPet(info);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not load new photo.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>
          Discover Your Preferred Dog
          <br />
          Breed
        </h1>
        <p>Search for a breed to see a photo and learn about it.</p>
      </header>

      <main className="app-main">
        <SearchBar
          breeds={breeds}
          onSelectBreed={handleSelectBreed}
          isLoading={isLoading}
        />
        {error && <div className="error-msg">{error}</div>}
        {currentPet && (
          <PetCard
            pet={currentPet}
            onNewPhoto={handleNewPhoto}
            isLoading={isLoading}
          />
        )}
      </main>
    </div>
  );
}

export default App;