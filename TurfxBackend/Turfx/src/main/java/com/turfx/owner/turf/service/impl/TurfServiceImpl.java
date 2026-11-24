package com.turfx.owner.turf.service.impl;

import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.turfx.owner.turf.dto.AddTurfRequest;
import com.turfx.owner.turf.dto.TurfSportRequest;
import com.turfx.owner.turf.entity.Turf;
import com.turfx.owner.turf.entity.TurfImage;
import com.turfx.owner.turf.entity.TurfSport;
import com.turfx.owner.turf.repository.TurfImageRepository;
import com.turfx.owner.turf.repository.TurfRepository;
import com.turfx.owner.turf.repository.TurfSportRepository;
import com.turfx.owner.turf.service.ITurfService;

@Service
public class TurfServiceImpl implements ITurfService
{

    private final TurfRepository turfRepository;
    private final TurfImageRepository turfImageRepository;
    private final TurfSportRepository turfSportRepository;

    public TurfServiceImpl(
            TurfRepository turfRepository,
            TurfImageRepository turfImageRepository,
            TurfSportRepository turfSportRepository) 
    {

        this.turfRepository = turfRepository;
        this.turfImageRepository = turfImageRepository;
        this.turfSportRepository = turfSportRepository;
    }

    @Override
    @Transactional
    public void addTurf(
            AddTurfRequest request,
            List<MultipartFile> turfImages,
            Map<String, MultipartFile> sportImages) 
    {

        // 1. Save Turf details
        Turf turf = new Turf();

        turf.setTurfName(request.getTurfName());
        turf.setLocation(request.getLocation());
        turf.setAddress(request.getAddress());
        turf.setTiming(request.getTiming());

        Turf savedTurf = turfRepository.save(turf);

        // 2. Save general Turf images
        List<TurfImage> imageList = new ArrayList<>();

        if (turfImages != null) 
        {

            for (MultipartFile file : turfImages) 
            {

                if (file == null || file.isEmpty()) 
                {
                    continue;
                }

                try 
                {
                    TurfImage image = new TurfImage();

                    image.setPhoto(file.getBytes());
                    image.setTurf(savedTurf);

                    imageList.add(image);

                } catch (IOException e) 
                {
                    throw new IllegalStateException(
                            "Unable to process turf image", e);
                }
            }
        }

        turfImageRepository.saveAll(imageList);

        // 3. Save sports and their images
        List<TurfSport> sportList = new ArrayList<>();

        for (TurfSportRequest sportRequest : request.getSports()) 
        {

            TurfSport sport = new TurfSport();

            sport.setSportName(sportRequest.getSportName());
            sport.setPrice(sportRequest.getPrice());
            sport.setTurf(savedTurf);

            MultipartFile sportImage = findSportImage(
                    sportImages, sportRequest.getSportName());

            try 
            {
                if (sportImage != null && !sportImage.isEmpty()) 
                {

                    sport.setPhoto(sportImage.getBytes());

                } else 
                {

                    sport.setPhoto(
                            getDefaultSportImage(sportRequest.getSportName()));
                }

            } catch (IOException e) 
            {
                throw new IllegalStateException(
                        "Unable to process sport image", e);
            }

            sportList.add(sport);
        }

        turfSportRepository.saveAll(sportList);
    }

    /////////////////////////////////////////////////////////
    ////////////////  HELPER FUNCTIONS  /////////////////////
    ////////////////////////////////////////////////////////
  
    // Find uploaded image using sport name
    private MultipartFile findSportImage(
            Map<String, MultipartFile> sportImages,
            String sportName) 
    {

        if (sportImages == null) 
        {
            return null;
        }

        for (Map.Entry<String, MultipartFile> entry : sportImages.entrySet()) 
        {

            if (entry.getKey().equalsIgnoreCase(sportName)) 
            {
                return entry.getValue();
            }
        }

        return null;
    }

    // Load default image from resources
    private byte[] getDefaultSportImage(String sportName) throws IOException 
    {

        String fileName = sportName.toLowerCase(Locale.ROOT) + ".jpg";

        ClassPathResource resource =
                new ClassPathResource("static/default-sports/" + fileName);

        try (InputStream inputStream = resource.getInputStream()) 
        {
            return inputStream.readAllBytes();
        }
    }
}
