package com.gamilmalah.parking.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ParkingResponseDto {
    private String parkingId;
    private String name;
    private String address;
    private double lat;
    private double lng;
    private Integer totalSpaces;
    private Integer availableSpaces;
    private String operatingHours;
    private String feeInfo;
    private double distanceKm;
}
