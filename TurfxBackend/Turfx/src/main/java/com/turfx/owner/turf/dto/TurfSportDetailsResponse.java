package com.turfx.owner.turf.dto;

import java.math.BigDecimal;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class TurfSportDetailsResponse 
{
    private String sportName;
    private BigDecimal price;
    private String imageUrl;
}