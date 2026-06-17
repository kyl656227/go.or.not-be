package com.gamilmalah.place;

import com.gamilmalah.place.dto.PlaceResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PlaceService {

    private final TourApiClient tourApiClient;

    public List<PlaceResponseDto> getPlaces(String category, int page) {
        return tourApiClient.fetchPlaces(category, page);
    }

    public PlaceResponseDto getPlaceDetail(String contentId) {
        return tourApiClient.fetchPlaceDetail(contentId);
    }
}
