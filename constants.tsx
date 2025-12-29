
import React from 'react';
import { RoomType, MaterialQuality, Country } from './types';

export const ROOM_TEMPLATES = [
  { type: RoomType.BEDROOM, defaultW: 12, defaultL: 14, icon: '🛏️' },
  { type: RoomType.KITCHEN, defaultW: 10, defaultL: 12, icon: '🍳' },
  { type: RoomType.LIVING_ROOM, defaultW: 16, defaultL: 20, icon: '🛋️' },
  { type: RoomType.BATHROOM, defaultW: 8, defaultL: 10, icon: '🚿' },
  { type: RoomType.GARAGE, defaultW: 20, defaultL: 20, icon: '🚗' },
  { type: RoomType.OFFICE, defaultW: 10, defaultL: 12, icon: '💻' },
];

export const MATERIAL_QUALITIES = [
  { value: MaterialQuality.BUDGET, label: 'Budget', description: 'Basic materials, DIY focus' },
  { value: MaterialQuality.STANDARD, label: 'Standard', description: 'Average quality materials' },
  { value: MaterialQuality.PREMIUM, label: 'Premium', description: 'High-end finishes and brands' },
  { value: MaterialQuality.LUXURY, label: 'Luxury', description: 'Custom artisan materials' },
];

export const COUNTRY_CONFIG = [
  { value: Country.KENYA, label: 'Kenya', currency: 'KES', symbol: 'Ksh' },
  { value: Country.USA, label: 'United States', currency: 'USD', symbol: '$' },
  { value: Country.UK, label: 'United Kingdom', currency: 'GBP', symbol: '£' },
];

export const ROOF_TYPES = ['Asphalt Shingle', 'Metal', 'Slate', 'Clay Tile', 'Concrete Tile'];
export const EXTERIOR_FINISHES = ['Vinyl Siding', 'Brick', 'Stucco', 'Wood Siding', 'Fiber Cement'];
export const FOUNDATION_TYPES = ['Slab', 'Crawl Space', 'Full Basement'];
