package com.gamilmalah.population;

import com.gamilmalah.common.response.ApiResponse;
import com.gamilmalah.population.dto.PopulationResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/population")
@RequiredArgsConstructor
public class PopulationController {

    private final PopulationService populationService;

    // 특정 장소의 실시간 유동인구/혼잡도
    @GetMapping("/{placeId}")
    public ApiResponse<PopulationResponseDto> getPopulation(@PathVariable String placeId) {
        return ApiResponse.ok(populationService.getPopulation(placeId));
    }
}
