import axios from 'axios';
import { API } from '../constants/api';
import { ApiResponse, Parking } from '../types';

export const parkingService = {
  getNearbyParking: async (lat: number, lng: number, radiusKm = 1.0): Promise<Parking[]> => {
    const res = await axios.get<ApiResponse<Parking[]>>(API.parking(lat, lng, radiusKm));
    return res.data.data;
  },
};
