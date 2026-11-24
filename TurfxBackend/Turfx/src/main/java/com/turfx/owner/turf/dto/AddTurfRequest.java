
package com.turfx.owner.turf.dto;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import lombok.Data;

@Data
public class AddTurfRequest 
{
    @NotBlank(message = "Turf name is required")
    private String turfName;

    @NotBlank(message = "Location is required")
    private String location;

    @NotBlank(message = "Address is required")
    private String address;

    @NotBlank(message = "Turf timing is required")
    private String timing;

    @NotEmpty(message = "At least one sport is required")
    @Valid
    private List<TurfSportRequest> sports;
}
