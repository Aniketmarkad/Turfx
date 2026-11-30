package com.turfx.common.slots.service;

import java.time.LocalDate;
import java.util.List;

import com.turfx.common.slots.dto.SlotResponse;

public interface ISlotService
{
    List<SlotResponse> viewSlots(Long turfSportId, LocalDate date);
}