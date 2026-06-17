package com.gamilmalah.place.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class PlaceResponseDto {
    private String contentId;
    private String title;
    private String category;       // TOUR / FOOD / SHOP
    private String address;
    private String imageUrl;
    private double lat;
    private double lng;
    private String congestionLevel; // 여유 / 보통 / 혼잡 / 매우혼잡
    private Integer parkingTotal;
    private Integer parkingAvailable;
}
