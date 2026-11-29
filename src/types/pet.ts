export interface PetInfo {
  breedKey: string;
  displayName: string;
  imageUrl: string;
  description: string;
}

export interface PetBreedListResponse {
  message: Record<string, string[]>;
  status: string;
}

export interface PetImageResponse {
  message: string;
  status: string;
}