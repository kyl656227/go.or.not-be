package com.gamilmalah.parking;

import com.gamilmalah.parking.dto.ParkingResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ParkingService {

    private final ParkingApiClient parkingApiClient;

    public List<ParkingResponseDto> getNearbyParking(double lat, double lng, double radiusKm) {
        return parkingApiClient.fetchNearbyParking(lat, lng, radiusKm);
    }
}
