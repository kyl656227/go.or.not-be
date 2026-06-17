package com.gamilmalah.population;

import com.gamilmalah.population.dto.PopulationResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Component
@RequiredArgsConstructor
public class PopulationApiClient {

    private final WebClient webClient;

    @Value("${population.api.key}")
    private String apiKey;

    // 대구광역시 생활이동인구 데이터 (공공데이터포털)
    // 실시간 혼잡도는 대구시 자체 API 또는 KT/SKT 유동인구 API 활용
    private static final String BASE_URL = "https://apis.data.go.kr";

    public PopulationResponseDto fetchPopulation(String placeId) {
        // TODO: 대구시 유동인구 API 연동
        return PopulationResponseDto.builder()
                .placeId(placeId)
                .congestionLevel("보통")
                .message("지금 가도 괜찮아요!")
                .build();
    }
}
