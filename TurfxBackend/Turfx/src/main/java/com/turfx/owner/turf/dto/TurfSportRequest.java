
package com.turfx.owner.turf.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class TurfSportRequest 
{

    @NotBlank(message = "Sport name is required")
    private String sportName;

    @NotNull(message = "Sport price is required")
    @DecimalMin(value = "0.01", message = "Price must be greater than zero")
    private BigDecimal price;
}
