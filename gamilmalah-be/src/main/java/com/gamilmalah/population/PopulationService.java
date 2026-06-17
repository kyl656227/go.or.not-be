package com.gamilmalah.population;

import com.gamilmalah.population.dto.PopulationResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PopulationService {

    private final PopulationApiClient populationApiClient;

    public PopulationResponseDto getPopulation(String placeId) {
        return populationApiClient.fetchPopulation(placeId);
    }
}
