package com.gamilmalah.population.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class PopulationResponseDto {
    private String placeId;
    private String placeName;
    private String congestionLevel;   // 여유 / 보통 / 혼잡 / 매우혼잡
    private Integer populationMin;
    private Integer populationMax;
    private String updatedAt;
    private String message;           // "지금 가도 괜찮아요!" 등 한마디 문구
}
