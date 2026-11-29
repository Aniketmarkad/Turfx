package com.turfx.owner.turf.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class TurfDetailsResponse 
{
    private String turfName;
    private String location;
    private String address;
    private String timing;
    private List<String> turfImages;
    private List<TurfSportDetailsResponse> sports;
}