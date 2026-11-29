import React, { useEffect, useState } from 'react';
import type { PetInfo } from '../types/pet';

interface PetCardProps {
  pet: PetInfo;
  onNewPhoto: () => void;
  isLoading?: boolean;
}

export const PetCard: React.FC<PetCardProps> = ({
  pet,
  onNewPhoto,
  isLoading = false,
}) => {
  const [imgSrc, setImgSrc] = useState(pet.imageUrl);
  const [fallbackStep, setFallbackStep] = useState(0);

  useEffect(() => {
    setImgSrc(pet.imageUrl);
    setFallbackStep(0);
  }, [pet.imageUrl, pet.breedKey]);

  const handleImgError = async () => {
    if (pet.breedKey === 'aspin') {
      if (fallbackStep === 0 && !imgSrc.endsWith('.png')) {
        setFallbackStep(1);
        setImgSrc(imgSrc.replace(/\.[^.]+$/, '.png'));
        return;
      }
      if (fallbackStep <= 1 && !imgSrc.endsWith('.webp')) {
        setFallbackStep(2);
        setImgSrc(imgSrc.replace(/\.[^.]+$/, '.webp'));
        return;
      }
      if (fallbackStep < 3) {
        setFallbackStep(3);
        try {
          const res = await fetch('https://dog.ceo/api/breeds/image/random');
          const data = await res.json();
          if (data?.message) {
            setImgSrc(data.message);
          }
        } catch {
          // keep current image state if network fails
        }
      }
    }
  };

  return (
    <article className="pet-card">
      <div className="pet-img-wrap">
        <img
          src={imgSrc}
          alt={pet.displayName}
          className="pet-img"
          onError={handleImgError}
        />
      </div>

      <div className="pet-info">
        <div className="pet-header-row">
          <h2 className="pet-name">{pet.displayName}</h2>
          <button
            type="button"
            className="new-photo-btn"
            onClick={onNewPhoto}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'New Photo'}
          </button>
        </div>

        <p className="pet-description">{pet.description}</p>
      </div>
    </article>
  );
};

export default PetCard;