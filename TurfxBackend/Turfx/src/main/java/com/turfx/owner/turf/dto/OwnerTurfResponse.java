package com.turfx.owner.turf.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class OwnerTurfResponse 
{

    private Long turfId;
    private String turfName;
    private String location;
    private byte[] turfImage;
}