package com.gamilmalah.place;

import com.gamilmalah.place.dto.PlaceResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class TourApiClient {

    private final WebClient webClient;

    @Value("${tour.api.key}")
    private String apiKey;

    private static final String BASE_URL = "https://apis.data.go.kr/B551011/KorService1";
    private static final String DAEGU_AREA_CODE = "4";

    // 카테고리 → TourAPI contentTypeId 매핑
    private static final Map<String, String> CATEGORY_MAP = Map.of(
            "TOUR", "12",  // 관광지
            "FOOD", "39",  // 음식점
            "SHOP", "38"   // 쇼핑
    );

    public List<PlaceResponseDto> fetchPlaces(String category, int page) {
        String contentTypeId = CATEGORY_MAP.getOrDefault(category, "12");

        // TODO: WebClient로 TourAPI 호출 후 파싱
        // GET /areaBasedList1?serviceKey={key}&areaCode=4&contentTypeId={id}&numOfRows=20&pageNo={page}
        return List.of();
    }

    public PlaceResponseDto fetchPlaceDetail(String contentId) {
        // TODO: WebClient로 상세 정보 조회
        // GET /detailCommon1?serviceKey={key}&contentId={contentId}
        return null;
    }
}
