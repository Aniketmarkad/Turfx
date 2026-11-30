
package com.turfx.common.slots.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.turfx.common.slots.dto.SlotResponse;
import com.turfx.common.slots.service.ISlotService;

@RestController
@RequestMapping("/api/common/slots")
public class SlotController
{

    private final ISlotService slotService;

    public SlotController(ISlotService slotService)
    {
        this.slotService = slotService;
    }

//====================================================================================//
//================================ 1. VIEW SLOTS =====================================//
//====================================================================================//

    @GetMapping("/view")
    public ResponseEntity<List<SlotResponse>> viewSlots(

            @RequestParam Long turfSportId,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate date
    )
    {

        // 1. Get generated slots from service
        List<SlotResponse> slots =
                slotService.viewSlots(turfSportId, date);

        // 2. Return slot details
        return ResponseEntity.ok(slots);
    }

}
