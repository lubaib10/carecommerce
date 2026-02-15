
export type CarType = 'Sedan' | 'SUV' | 'Coupe' | 'Electric' | 'Luxury' | 'Sports';

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  type: CarType;
  image: string;
  description: string;
  specs: {
    hp: number;
    acceleration: string;
    topSpeed: string;
    range?: string;
    fuelType: string;
  };
  featured?: boolean;
}

export interface CartItem extends Car {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
