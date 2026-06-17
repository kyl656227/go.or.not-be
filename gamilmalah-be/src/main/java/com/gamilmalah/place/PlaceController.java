package com.gamilmalah.place;

import com.gamilmalah.common.response.ApiResponse;
import com.gamilmalah.place.dto.PlaceResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/places")
@RequiredArgsConstructor
public class PlaceController {

    private final PlaceService placeService;

    // 대구 장소 목록 조회 (카테고리별: TOUR/FOOD/SHOP)
    @GetMapping
    public ApiResponse<List<PlaceResponseDto>> getPlaces(
            @RequestParam(defaultValue = "TOUR") String category,
            @RequestParam(defaultValue = "1") int page) {
        return ApiResponse.ok(placeService.getPlaces(category, page));
    }

    // 장소 상세 (혼잡도 + 주차 포함)
    @GetMapping("/{contentId}")
    public ApiResponse<PlaceResponseDto> getPlaceDetail(@PathVariable String contentId) {
        return ApiResponse.ok(placeService.getPlaceDetail(contentId));
    }
}
