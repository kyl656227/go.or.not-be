import axios from 'axios';
import { API } from '../constants/api';
import { ApiResponse, Category, Place } from '../types';

export const placeService = {
  getPlaces: async (category: Category, page = 1): Promise<Place[]> => {
    const res = await axios.get<ApiResponse<Place[]>>(API.places(category, page));
    return res.data.data;
  },

  getPlaceDetail: async (contentId: string): Promise<Place> => {
    const res = await axios.get<ApiResponse<Place>>(API.placeDetail(contentId));
    return res.data.data;
  },
};
