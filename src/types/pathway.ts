
export interface SequenceAbility {
  name: string;
  description: string;
  category: "Passive" | "Active" | "Authority" | "Divine";
}

export interface AdvancementRitual {
  name: string;
  description: string;
  requirements: string[];
  finalCondition: string;
  symbolism: string;
}

export interface Sequence {
  id: number;
  name: string;
  title: string;
  rank: string;
  authority: string;
  description: string;
  image: string;
  abilities: SequenceAbility[];
  ritual: AdvancementRitual;
}

export interface Pathway {
  name: string;
  subtitle: string;
  description: string;
  symbol: string;
  sequences: Sequence[];
}
