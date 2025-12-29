
export enum RoomType {
  BEDROOM = 'Bedroom',
  KITCHEN = 'Kitchen',
  LIVING_ROOM = 'Living Room',
  BATHROOM = 'Bathroom',
  GARAGE = 'Garage',
  HALLWAY = 'Hallway',
  DINING = 'Dining Room',
  OFFICE = 'Office'
}

export enum MaterialQuality {
  BUDGET = 'Budget',
  STANDARD = 'Standard',
  PREMIUM = 'Premium',
  LUXURY = 'Luxury'
}

export enum Country {
  KENYA = 'Kenya',
  USA = 'USA',
  UK = 'UK'
}

export interface Room {
  id: string;
  type: RoomType;
  width: number; // in feet
  length: number; // in feet
  flooring: string;
  wallFinish: string;
  windows: number;
}

export interface HouseState {
  location: string;
  country: Country;
  rooms: Room[];
  materialQuality: MaterialQuality;
  roofType: string;
  exteriorFinish: string;
  foundationType: string;
}

export interface CostBreakdownItem {
  category: string;
  estimatedCost: number;
  description: string;
}

export interface FullEstimate {
  totalCost: number;
  costPerSqFt: number;
  totalSqFt: number;
  breakdown: CostBreakdownItem[];
  aiAdvice: string;
  currencySymbol: string;
}
