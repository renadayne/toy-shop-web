export interface Product {
  id: string
  name: string
  price: number
  category: 'Cards' | 'Blind Box' | 'Figures' | 'Accessories'
  image: string
  description: string
  stock: number
}

export const products: Product[] = [
  {
    id: 'card-kayou-naruto-bp',
    name: 'Kayou Naruto BP - Booster Pack',
    price: 65000,
    category: 'Cards',
    image: 'https://placehold.co/600x600/png?text=Kayou%20Naruto%20BP',
    description:
      'Official Kayou Naruto booster pack with a mix of rare and common cards.',
    stock: 34,
  },
  {
    id: 'card-little-frog',
    name: 'Little Frog Trading Card - Starter Set',
    price: 99000,
    category: 'Cards',
    image: 'https://placehold.co/600x600/png?text=Little%20Frog%20Cards',
    description:
      'Cute Little Frog starter set with assorted character cards.',
    stock: 21,
  },
  {
    id: 'blindbox-skullpanda',
    name: 'Skullpanda Blind Box - Random',
    price: 220000,
    category: 'Blind Box',
    image: 'https://placehold.co/600x600/png?text=Skullpanda%20Blind%20Box',
    description:
      'Mystery Skullpanda blind box with one random figure inside.',
    stock: 15,
  },
  {
    id: 'blindbox-labubu',
    name: 'Labubu Blind Box - Random',
    price: 240000,
    category: 'Blind Box',
    image: 'https://placehold.co/600x600/png?text=Labubu%20Blind%20Box',
    description:
      'Labubu blind box series with an adorable surprise figure.',
    stock: 18,
  },
  {
    id: 'figure-luffy',
    name: 'One Piece Luffy Figure',
    price: 490000,
    category: 'Figures',
    image: 'https://placehold.co/600x600/png?text=Luffy%20Figure',
    description:
      'High-quality Luffy figure with detailed paint and dynamic pose.',
    stock: 9,
  },
  {
    id: 'accessory-card-sleeves',
    name: 'Anime Card Sleeves - 60pcs',
    price: 45000,
    category: 'Accessories',
    image: 'https://placehold.co/600x600/png?text=Card%20Sleeves',
    description: 'Protective sleeves to keep your cards clean and safe.',
    stock: 40,
  },
]
