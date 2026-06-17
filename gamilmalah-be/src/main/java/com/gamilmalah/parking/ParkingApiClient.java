package com.gamilmalah.parking;

import com.gamilmalah.parking.dto.ParkingResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;

@Component
@RequiredArgsConstructor
public class ParkingApiClient {

    private final WebClient webClient;

    @Value("${parking.api.key}")
    private String apiKey;

    // 공공데이터포털: 대구광역시 주차장 실시간 정보
    private static final String BASE_URL = "https://apis.data.go.kr/6270000/dgParkNew";

    public List<ParkingResponseDto> fetchNearbyParking(double lat, double lng, double radiusKm) {
        // TODO: 주차장 목록 조회 후 거리 필터링
        // GET /getParkingAvailList?serviceKey={key}&pageNo=1&numOfRows=100
        return List.of();
    }
}
