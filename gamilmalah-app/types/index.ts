export type Category = 'TOUR' | 'FOOD' | 'SHOP';

export type CongestionLevel = '여유' | '보통' | '혼잡' | '매우혼잡';

export interface Place {
  contentId: string;
  title: string;
  category: Category;
  address: string;
  imageUrl: string;
  lat: number;
  lng: number;
  congestionLevel: CongestionLevel;
  parkingTotal: number | null;
  parkingAvailable: number | null;
}

export interface Parking {
  parkingId: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  totalSpaces: number;
  availableSpaces: number;
  operatingHours: string;
  feeInfo: string;
  distanceKm: number;
}

export interface Population {
  placeId: string;
  placeName: string;
  congestionLevel: CongestionLevel;
  populationMin: number | null;
  populationMax: number | null;
  updatedAt: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
