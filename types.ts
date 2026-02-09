
export enum CardRarity {
  COMMON = 'Common',
  UNCOMMON = 'Uncommon',
  RARE = 'Rare',
  MYTHIC = 'Mythic Rare'
}

export enum CardColor {
  WHITE = 'White',
  BLUE = 'Blue',
  BLACK = 'Black',
  RED = 'Red',
  GREEN = 'Green',
  ARTIFACT = 'Artifact',
  MULTICOLOR = 'Multicolor',
  LAND = 'Land'
}

export interface MTGCardData {
  name: string;
  manaCost: string;
  typeLine: string;
  rarity: CardRarity;
  oracleText: string;
  flavorText?: string;
  power?: string;
  toughness?: string;
  artPrompt: string;
  primaryColor: CardColor;
  artistName: string;
}

export interface AppState {
  isGenerating: boolean;
  error: string | null;
  generatedCard: MTGCardData | null;
  imageUrl: string | null;
}
