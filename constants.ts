
import { Car } from './types';

export const CARS: Car[] = [
  {
    id: '1',
    make: 'Porsche',
    model: 'Taycan Turbo S',
    year: 2024,
    price: 194900,
    type: 'Electric',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200',
    description: 'Experience pure electric performance with the iconic Porsche DNA.',
    specs: {
      hp: 750,
      acceleration: '2.6s',
      topSpeed: '161 mph',
      range: '246 miles',
      fuelType: 'Electric'
    },
    featured: true
  },
  {
    id: '2',
    make: 'BMW',
    model: 'M8 Competition',
    year: 2023,
    price: 134100,
    type: 'Coupe',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200',
    description: 'The ultimate driving machine, refined for luxury and performance.',
    specs: {
      hp: 617,
      acceleration: '3.0s',
      topSpeed: '190 mph',
      fuelType: 'Gasoline'
    },
    featured: true
  },
  {
    id: '3',
    make: 'Tesla',
    model: 'Model S Plaid',
    year: 2024,
    price: 89990,
    type: 'Electric',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1200',
    description: 'The quickest accelerating car in production today.',
    specs: {
      hp: 1020,
      acceleration: '1.99s',
      topSpeed: '200 mph',
      range: '396 miles',
      fuelType: 'Electric'
    }
  },
  {
    id: '4',
    make: 'Mercedes-Benz',
    model: 'G-Class G 63',
    year: 2023,
    price: 179000,
    type: 'SUV',
    image: 'https://images.unsplash.com/photo-1520050206274-a1af44640c6d?auto=format&fit=crop&q=80&w=1200',
    description: 'Luxury meets rugged off-road capability in this timeless icon.',
    specs: {
      hp: 577,
      acceleration: '4.5s',
      topSpeed: '137 mph',
      fuelType: 'Gasoline'
    },
    featured: true
  },
  {
    id: '5',
    make: 'Audi',
    model: 'RS e-tron GT',
    year: 2024,
    price: 147100,
    type: 'Electric',
    image: 'https://images.unsplash.com/photo-1614200024993-45582306915f?auto=format&fit=crop&q=80&w=1200',
    description: 'Electric mobility meets high-performance grand touring.',
    specs: {
      hp: 637,
      acceleration: '3.1s',
      topSpeed: '155 mph',
      range: '232 miles',
      fuelType: 'Electric'
    }
  },
  {
    id: '6',
    make: 'Lucid',
    model: 'Air Sapphire',
    year: 2024,
    price: 249000,
    type: 'Luxury',
    image: 'https://images.unsplash.com/photo-1669023414166-a4cc7c0fe1f5?auto=format&fit=crop&q=80&w=1200',
    description: 'The world\'s first luxury electric super-sports sedan.',
    specs: {
      hp: 1234,
      acceleration: '1.89s',
      topSpeed: '205 mph',
      range: '427 miles',
      fuelType: 'Electric'
    }
  }
];
