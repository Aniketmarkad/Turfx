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
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import com.turfx.owner.turf.dto.AddTurfRequest;
import com.turfx.owner.turf.dto.OwnerTurfResponse;
import com.turfx.owner.turf.dto.TurfDetailsResponse;
import com.turfx.owner.turf.dto.TurfSportDetailsResponse;
import com.turfx.owner.turf.dto.TurfSportRequest;
import com.turfx.owner.turf.entity.Turf;
import com.turfx.owner.turf.entity.TurfImage;
import com.turfx.owner.turf.entity.TurfSport;
import com.turfx.owner.turf.repository.TurfImageRepository;
import com.turfx.owner.turf.repository.TurfRepository;
import com.turfx.owner.turf.repository.TurfSportRepository;
import com.turfx.owner.turf.service.ITurfService;
import com.turfx.user.entity.User;
import com.turfx.user.repository.UserRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class TurfServiceImpl implements ITurfService
{

    private final TurfRepository turfRepository;
    private final TurfImageRepository turfImageRepository;
    private final TurfSportRepository turfSportRepository;
    private final UserRepository userRepository;

    public TurfServiceImpl(
            TurfRepository turfRepository,
            TurfImageRepository turfImageRepository,
            TurfSportRepository turfSportRepository,
            UserRepository userRepository
            ) 
    {

        this.turfRepository = turfRepository;
        this.turfImageRepository = turfImageRepository;
        this.turfSportRepository = turfSportRepository;
        this.userRepository = userRepository;
    }

//====================================================================================//
//=============================== 1. ADD TURF ========================================//
//====================================================================================//

    @Override
    @Transactional
    public void addTurf(
    		Long ownerId,
            AddTurfRequest request,
            List<MultipartFile> turfImages,
            Map<String, MultipartFile> sportImages) 
    {
    	
    	// 1. Find Owner
        User owner = userRepository.findById(ownerId)
                .orElseThrow(() ->
                        new EntityNotFoundException("Owner not found"));
        
        // 2. Save Turf details
        Turf turf = new Turf();

        turf.setTurfName(request.getTurfName());
        turf.setLocation(request.getLocation());
        turf.setAddress(request.getAddress());
        turf.setTiming(request.getTiming());
        turf.setOwner(owner);

        Turf savedTurf = turfRepository.save(turf);

        // 3. Save general Turf images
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

        // 4. Save sports and their images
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
    
//====================================================================================//
//=========================== 2. VIEW ALL OWNER TURFS ================================//
//====================================================================================//

@Override
	public List<OwnerTurfResponse> getOwnerTurfs(Long ownerId) 
	{
	
	    // 1. Get all turfs belonging to this owner
	    List<Turf> turfs = turfRepository.findByOwner_Id(ownerId);
	
	    // 2. Create response list
	    List<OwnerTurfResponse> responseList = new ArrayList<>();
	
	    // 3. Process each turf
	    for (Turf turf : turfs) 
	    {
	
	    	TurfImage turfImage = turfImageRepository
	    	        .findFirstByTurf_IdOrderByIdAsc(turf.getId())
	    	        .orElse(null);

	    	String imageUrl = null;

	    	if (turfImage != null) 
	    	{
	    	    imageUrl = ServletUriComponentsBuilder
	    	            .fromCurrentContextPath()
	    	            .path("/api/owner/turfs/images/")
	    	            .path(String.valueOf(turfImage.getId()))
	    	            .toUriString();
	    	}
	    	
	        // Create response object
	        OwnerTurfResponse response = new OwnerTurfResponse(
	                turf.getId(),
	                turf.getTurfName(),
	                turf.getLocation(),
	                imageUrl
	        );
	
	        responseList.add(response);
	    }
	
	    return responseList;
	}

//====================================================================================//
//=============================== 3. GET TURF IMAGE ==================================//
//====================================================================================//
	@Override
	public byte[] getTurfImage(Long imageId) 
	{
	    TurfImage image = turfImageRepository.findById(imageId)
	            .orElseThrow(() ->
	                    new EntityNotFoundException("Turf image not found"));
	
	    return image.getPhoto();
	}

//====================================================================================//
//======================== 4. GET PARTICULAR TURF DETAILS ============================//
//====================================================================================//

	@Override
	@Transactional(readOnly = true)
	public TurfDetailsResponse getTurfDetails(Long ownerId, Long turfId)
	{
	    // 1. Find selected turf and verify owner
	    Turf turf = turfRepository
	            .findByIdAndOwner_Id(turfId, ownerId)
	            .orElseThrow(() ->
	                    new EntityNotFoundException("Turf not found"));

	    // 2. Find all images belonging to selected turf
	    List<TurfImage> turfImages =
	            turfImageRepository.findByTurf_IdOrderByIdAsc(turfId);

	    // 3. Generate image URLs for all turf images
	    List<String> turfImageUrls = new ArrayList<>();

	    for (TurfImage image : turfImages)
	    {
	        String imageUrl = ServletUriComponentsBuilder
	                .fromCurrentContextPath()
	                .path("/api/owner/turfs/images/")
	                .path(String.valueOf(image.getId()))
	                .toUriString();

	        turfImageUrls.add(imageUrl);
	    }

	    // 4. Find all sports belonging to selected turf
	    List<TurfSport> turfSports =
	            turfSportRepository.findByTurf_IdOrderByIdAsc(turfId);

	    // 5. Generate sport details and their image URLs
	    List<TurfSportDetailsResponse> sportResponses = new ArrayList<>();

	    for (TurfSport sport : turfSports)
	    {
	        String sportImageUrl = ServletUriComponentsBuilder
	                .fromCurrentContextPath()
	                .path("/api/owner/turfs/sports/images/")
	                .path(String.valueOf(sport.getId()))
	                .toUriString();

	        TurfSportDetailsResponse sportResponse =
	                new TurfSportDetailsResponse(
	                        sport.getSportName(),
	                        sport.getPrice(),
	                        sportImageUrl
	                );

	        sportResponses.add(sportResponse);
	    }

	    // 6. Create and return complete turf details response
	    return new TurfDetailsResponse(
	            turf.getTurfName(),
	            turf.getLocation(),
	            turf.getAddress(),
	            turf.getTiming(),
	            turfImageUrls,
	            sportResponses
	    );
	}
//====================================================================================//
//========================== 5. GET SPORT IMAGE =========================================//
//====================================================================================//

	@Override
	public byte[] getSportImage(Long sportId)
	{
	    // 1. Find sport using sport ID
	    TurfSport sport = turfSportRepository.findById(sportId)
	            .orElseThrow(() ->
	                    new EntityNotFoundException("Sport not found"));

	    // 2. Return sport image
	    return sport.getPhoto();
	}
}