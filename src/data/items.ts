export interface Item {
  id: string;
  name: string;
  price: number;
  emoji: string;
  category: string;
  maxQty?: number;
  description: string;
}

export const items: Item[] = [
  // Everyday
  { id: 'coffee', name: 'Cup of Coffee', price: 5, emoji: '☕', category: 'Everyday', description: 'A nice latte' },
  { id: 'big-mac', name: 'Big Mac', price: 6, emoji: '🍔', category: 'Everyday', description: 'The classic' },
  { id: 'movie-ticket', name: 'Movie Ticket', price: 15, emoji: '🎬', category: 'Everyday', description: 'One admission' },
  { id: 'nice-dinner', name: 'Nice Dinner', price: 150, emoji: '🍽️', category: 'Everyday', description: 'For two, with wine' },
  { id: 'iphone', name: 'iPhone', price: 1_200, emoji: '📱', category: 'Everyday', description: 'Latest model, Pro Max' },
  { id: 'gaming-pc', name: 'Gaming PC', price: 3_000, emoji: '🖥️', category: 'Everyday', description: 'RTX 5090, the works' },
  { id: 'rolex', name: 'Rolex Watch', price: 15_000, emoji: '⌚', category: 'Everyday', description: 'Submariner' },

  // Transport
  { id: 'used-car', name: 'Used Car', price: 25_000, emoji: '🚗', category: 'Transport', description: 'Reliable Honda Civic' },
  { id: 'tesla', name: 'Tesla Model S', price: 90_000, emoji: '⚡', category: 'Transport', description: 'Fully loaded' },
  { id: 'ferrari', name: 'Ferrari', price: 350_000, emoji: '🏎️', category: 'Transport', description: 'F8 Tributo' },
  { id: 'yacht', name: 'Mega Yacht', price: 150_000_000, emoji: '🛥️', category: 'Transport', description: '300ft, with helipad' },
  { id: 'private-jet', name: 'Private Jet', price: 70_000_000, emoji: '✈️', category: 'Transport', description: 'Gulfstream G700' },

  // Real Estate
  { id: 'house', name: 'Average House', price: 400_000, emoji: '🏠', category: 'Real Estate', description: 'US median home' },
  { id: 'mansion', name: 'Mansion', price: 10_000_000, emoji: '🏰', category: 'Real Estate', description: 'Beverly Hills' },
  { id: 'skyscraper', name: 'Skyscraper', price: 1_500_000_000, emoji: '🏗️', category: 'Real Estate', description: 'Like One World Trade Center', maxQty: 50 },
  { id: 'island', name: 'Private Island', price: 50_000_000, emoji: '🏝️', category: 'Real Estate', description: 'Caribbean, 100 acres' },

  // Wild
  { id: 'nfl-team', name: 'NFL Team', price: 4_000_000_000, emoji: '🏈', category: 'Wild', description: 'Your own franchise', maxQty: 32 },
  { id: 'cruise-ship', name: 'Cruise Ship', price: 1_000_000_000, emoji: '🚢', category: 'Wild', description: 'Brand new, 5000 passengers' },
  { id: 'satellite', name: 'Satellite', price: 300_000_000, emoji: '🛰️', category: 'Wild', description: 'Communications satellite' },
  { id: 'hospital', name: 'Hospital', price: 500_000_000, emoji: '🏥', category: 'Wild', description: 'State-of-the-art, 500 beds' },
  { id: 'aircraft-carrier', name: 'Aircraft Carrier', price: 13_000_000_000, emoji: '⚓', category: 'Wild', description: 'Gerald R. Ford class', maxQty: 10 },
  { id: 'mona-lisa', name: 'Mona Lisa', price: 860_000_000, emoji: '🖼️', category: 'Wild', description: 'Estimated value', maxQty: 1 },
  { id: 'nba-team', name: 'NBA Team', price: 3_000_000_000, emoji: '🏀', category: 'Wild', description: 'Your own basketball team', maxQty: 30 },
  { id: 'space-trip', name: 'Trip to Space', price: 55_000_000, emoji: '🚀', category: 'Wild', description: 'ISS visit, 10 days' },
  { id: 'gold-bar', name: 'Gold Bar (400oz)', price: 750_000, emoji: '🪙', category: 'Wild', description: 'London Good Delivery bar' },
];
