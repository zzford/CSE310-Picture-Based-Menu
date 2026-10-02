// Core data model: Item -> ModifierGroups -> Options
// Every pickable thing has an image, caption, and spoken label.

export interface Option {
  id: string;            // Square catalog ID once connected
  caption: string;
  spokenLabel: string;   // what text-to-speech says
  imageUrl: string;
  available: boolean;
}

export interface ModifierGroup {
  id: string;
  name: string;          // e.g. "Flavor", "Size", "Toppings"
  spokenLabel: string;
  minSelections: number;
  maxSelections: number;
  options: Option[];
}

export interface MenuItem {
  id: string;
  category: "drinks" | "ice-cream" | "baked-goods";
  caption: string;
  spokenLabel: string;
  imageUrl: string;
  available: boolean;
  modifierGroups: ModifierGroup[];
}

export interface OrderLine {
  itemId: string;
  selections: Record<string, string[]>; // modifierGroupId -> option IDs
}

export interface Order {
  lines: OrderLine[];
}
