package com.gamilmalah.parking;

import com.gamilmalah.common.response.ApiResponse;
import com.gamilmalah.parking.dto.ParkingResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/parking")
@RequiredArgsConstructor
public class ParkingController {

    private final ParkingService parkingService;

    // 특정 좌표 근처 주차장 목록 (반경 km)
    @GetMapping
    public ApiResponse<List<ParkingResponseDto>> getNearbyParking(
            @RequestParam double lat,
            @RequestParam double lng,
            @RequestParam(defaultValue = "1.0") double radiusKm) {
        return ApiResponse.ok(parkingService.getNearbyParking(lat, lng, radiusKm));
    }
}
