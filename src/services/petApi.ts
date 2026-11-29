import { getPetDescription } from '../data/petDetails';
import type {
  PetBreedListResponse,
  PetImageResponse,
  PetInfo,
} from '../types/pet';

const BASE_URL = 'https://dog.ceo/api';

const ASPIN_PHOTOS = [
  '/1000111756.jpg',
  '/1000111757.jpg',
  '/1000111758.jpg',
  '/1000111759.jpg',
  '/1000111758_2.jpg',
  '/1000111759_2.jpg',
  '/1000111760.jpg',
  '/1000111761.jpg',
  '/1000111762.jpg',
  '/1000111763.jpg',
  '/1000111764.jpg',
  '/1000111765.jpg',
  '/1000111766.jpg',
];

export interface BreedOption {
  key: string;
  displayName: string;
}

function formatName(breed: string, subBreed?: string): string {
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  return subBreed ? `${cap(subBreed)} ${cap(breed)}` : cap(breed);
}

export function getAspinPhotoByIndex(index: number): string {
  if (ASPIN_PHOTOS.length === 0) return '/1000111756.jpg';
  const safeIndex =
    ((index % ASPIN_PHOTOS.length) + ASPIN_PHOTOS.length) % ASPIN_PHOTOS.length;
  return ASPIN_PHOTOS[safeIndex];
}

export async function fetchAllBreeds(): Promise<BreedOption[]> {
  const res = await fetch(`${BASE_URL}/breeds/list/all`);
  if (!res.ok) {
    throw new Error('Could not load dog breeds.');
  }

  const data: PetBreedListResponse = await res.json();
  const list: BreedOption[] = [];

  Object.entries(data.message).forEach(([breed, subs]) => {
    if (Array.isArray(subs) && subs.length === 0) {
      list.push({ key: breed, displayName: formatName(breed) });
    } else if (Array.isArray(subs)) {
      subs.forEach((sub: string) => {
        list.push({
          key: `${breed}/${sub}`,
          displayName: formatName(breed, sub),
        });
      });
    }
  });

  list.push({ key: 'aspin', displayName: 'Aspin' });
  return list.sort((a, b) => a.displayName.localeCompare(b.displayName));
}

export async function fetchPetPhoto(
  option: BreedOption,
  aspinIndex = 0
): Promise<PetInfo> {
  const description = getPetDescription(option.key, option.displayName);

  if (option.key === 'aspin') {
    return {
      breedKey: 'aspin',
      displayName: option.displayName,
      imageUrl: getAspinPhotoByIndex(aspinIndex),
      description,
    };
  }

  const res = await fetch(`${BASE_URL}/breed/${option.key}/images/random`);
  if (!res.ok) {
    throw new Error(`Could not load photo for ${option.displayName}.`);
  }

  const data: PetImageResponse = await res.json();

  return {
    breedKey: option.key,
    displayName: option.displayName,
    imageUrl: data.message,
    description,
  };
}