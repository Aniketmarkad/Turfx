
package com.turfx.common.slots.service.impl;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeFormatterBuilder;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

import org.springframework.stereotype.Service;

import com.turfx.common.slots.dto.SlotResponse;
import com.turfx.common.slots.service.ISlotService;
import com.turfx.owner.turf.repository.TurfSportRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class SlotServiceImpl implements ISlotService
{
    private final TurfSportRepository turfSportRepository;

    public SlotServiceImpl(TurfSportRepository turfSportRepository)
    {
        this.turfSportRepository = turfSportRepository;
    }

//====================================================================================//
//=============================== 1. VIEW SLOTS ======================================//
//====================================================================================//

    @Override
    public List<SlotResponse> viewSlots(Long turfSportId, LocalDate date)
    {
        // 1. Find turf operating timing using sport ID
        String timing = turfSportRepository.findTurfTimingBySportId(turfSportId);

        // 2. Check whether the selected sport exists
        if (timing == null)
        {
            throw new EntityNotFoundException("Sport not found");
        }

        // 3. Separate opening and closing time
        String[] timeRange = timing.split("-");

        if (timeRange.length != 2)
        {
            throw new IllegalArgumentException("Invalid turf timing format");
        }

        // 4. Normalize time format to handle values like 12AM
        String openingTimeText = timeRange[0].trim()
                .replaceAll("(?i)(\\d)(AM|PM)$", "$1 $2");

        String closingTimeText = timeRange[1].trim()
                .replaceAll("(?i)(\\d)(AM|PM)$", "$1 $2");

        // 5. Define time format
        DateTimeFormatter formatter = new DateTimeFormatterBuilder()
                .parseCaseInsensitive()
                .appendPattern("h a")
                .toFormatter(Locale.ENGLISH);

        // 6. Convert timing strings into LocalTime
        LocalTime openingTime = LocalTime.parse(openingTimeText, formatter);
        LocalTime closingTime = LocalTime.parse(closingTimeText, formatter);

        // 7. Convert opening and closing time into minutes
        int openingMinutes = openingTime.getHour() * 60
                + openingTime.getMinute();

        int closingMinutes = closingTime.getHour() * 60
                + closingTime.getMinute();

        // 8. Handle midnight and overnight closing time
        if (closingMinutes <= openingMinutes)
        {
            closingMinutes += 24 * 60;
        }

        // 9. Create slot response list
        List<SlotResponse> slotList = new ArrayList<>();

        // 10. Define slot display format
        DateTimeFormatter slotFormatter =
                DateTimeFormatter.ofPattern("h a", Locale.ENGLISH);

        // 11. Generate one-hour slots
        for (int startMinutes = openingMinutes;
                startMinutes + 60 <= closingMinutes;
                startMinutes += 60)
        {
            // 12. Calculate slot end time
            int endMinutes = startMinutes + 60;

            // 13. Convert minutes into LocalTime for display
            LocalTime startTime = LocalTime.of(
                    (startMinutes / 60) % 24,
                    startMinutes % 60);

            LocalTime endTime = LocalTime.of(
                    (endMinutes / 60) % 24,
                    endMinutes % 60);

            // 14. Create slot response object
            SlotResponse slotResponse = new SlotResponse();

            // 15. Format slot start and end time
            String slotTime = startTime.format(slotFormatter)
                    + " - "
                    + endTime.format(slotFormatter);

            // 16. Set slot details
            slotResponse.setSlot(slotTime);
            slotResponse.setStatus("AVAILABLE");

            // 17. Add slot to response list
            slotList.add(slotResponse);
        }

        // 18. Return generated slots
        return slotList;
    }
}
