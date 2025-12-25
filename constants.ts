
import { Product } from './types';

export const CATEGORIES = [
  { id: '0', name: 'All', image: '' },
  { id: '1', name: 'Vegetables & Fruit', image: 'https://i.ibb.co/kVNk5j9J/blob.png' }, 
  { id: '2', name: 'Atta, Rice & Dal', image: 'https://i.ibb.co/bRyXBCds/blob.png' }, 
  { id: '3', name: 'Dairy & Breakfast', image: 'https://i.ibb.co/b5Rb3S81/blob.jpg' }, 
  { id: '4', name: 'Snacks & Munchies', image: 'https://i.ibb.co/MxfTBXvd/blob.png' }, 
  { id: '5', name: 'Drinks & Juices', image: 'https://i.ibb.co/7JsVmhXz/blob.jpg' }, 
  { id: '6', name: 'Instant Food', image: 'https://i.ibb.co/nNjkZpxx/blob.png' }, 
  { id: '7', name: 'Chicken & Fish', image: 'https://i.ibb.co/MkQqffqC/blob.png' }, 
  { id: '8', name: 'Bakery & Biscuits', image: 'https://i.ibb.co/gLSyWL4m/blob.png' }, 
  { id: '9', name: 'Cleaning Essentials', image: 'https://i.ibb.co/KxjQF1Vp/blob.png' }, 
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Potato (Alu)',
    price: 30,
    oldPrice: 35,
    image: 'https://images.unsplash.com/photo-1518977676601-b53f02bad67b?auto=format&fit=crop&w=300&q=80',
    unit: '1 kg',
    category: 'Vegetables & Fruit',
    subCategory: 'Fresh Vegetables',
    description: 'Fresh organic potatoes from the local farm.',
    discount: '15% OFF'
  },
  {
    id: '2',
    name: 'Fresh Red Apple',
    price: 180,
    oldPrice: 220,
    image: 'https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?auto=format&fit=crop&w=300&q=80', 
    unit: '1 kg',
    category: 'Vegetables & Fruit',
    subCategory: 'Fresh Fruits',
    description: 'Crispy and sweet red apples imported from Shimla.',
    discount: '20% OFF'
  }
];
