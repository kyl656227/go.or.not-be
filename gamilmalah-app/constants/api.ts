export const BASE_URL = 'http://localhost:8080';

export const API = {
  places: (category: string, page = 1) =>
    `${BASE_URL}/api/places?category=${category}&page=${page}`,
  placeDetail: (contentId: string) =>
    `${BASE_URL}/api/places/${contentId}`,
  parking: (lat: number, lng: number, radiusKm = 1.0) =>
    `${BASE_URL}/api/parking?lat=${lat}&lng=${lng}&radiusKm=${radiusKm}`,
  population: (placeId: string) =>
    `${BASE_URL}/api/population/${placeId}`,
};
