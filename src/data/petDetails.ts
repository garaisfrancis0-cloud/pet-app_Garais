export const PET_DETAILS: Record<string, string> = {
  aspin:
    'Aspins (Asong Pinoy) are the native companion dogs of the Philippines, celebrated for their loyalty, intelligence, and adaptability across different homes and communities. Naturally resilient and observant, they form strong bonds with their families and adjust smoothly to daily routines. Whether acting as a gentle household companion or an attentive presence around the yard, an Aspin brings genuine warmth and dependability.',
  affenpinscher:
    'The Affenpinscher is a compact, confident toy breed from Germany known for its expressive monkey-like face, wiry coat, and bold personality. Despite its small size, it carries itself with surprising self-assurance and curiosity, balancing playful moments with a strong attachment to its family. With proper care and gentle training, an Affenpinscher makes a lively, character-filled companion for people who appreciate a spirited little dog.',
  beagle:
    'Beagles are cheerful, energetic scent hounds known for their expressive eyes, long floppy ears, and eager-to-explore nature. Originally bred for trailing, they enjoy outdoor walks, playtime, and being surrounded by people who share their lively spirit. With steady routines and affection, a Beagle makes a warm and engaging companion.',
  pug:
    'Pugs are compact, charming companion dogs recognized by their wrinkled foreheads, dark eyes, and curled tails. Affectionate and full of personality, they love staying close to their humans and enjoy relaxed indoor time along with light play. Their expressive faces and easygoing nature make them endearing everyday companions.',
  'retriever/golden':
    'Golden Retrievers are friendly, intelligent dogs famous for their golden coats, gentle mouths, and patient temperament. Well-suited for active households and family life, they respond well to training and enjoy outdoor adventures as much as quiet time at home. Their steady affection and enthusiasm make them dependable companions.',
  husky:
    'Siberian Huskies are spirited, athletic dogs with thick double coats, striking eyes, and lively personalities. Built for stamina and movement, they thrive with regular exercise, mental engagement, and close companionship. Their expressive nature and playful energy bring plenty of character to an active home.',
};

export function getPetDescription(breedKey: string, displayName: string): string {
  const exact = PET_DETAILS[breedKey.toLowerCase()];
  if (exact) return exact;

  const mainBreed = breedKey.split('/')[0].toLowerCase();
  if (PET_DETAILS[mainBreed]) return PET_DETAILS[mainBreed];

  return `The ${displayName} is a distinct dog breed valued for its unique build, habits, and companionship. Each dog in this breed brings its own blend of energy, curiosity, and personality that becomes clear through daily care and interaction. Viewing photos and reading about the ${displayName} offers a closer look at what makes it a memorable pet.`;
}