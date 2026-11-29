package com.turfx.owner.turf.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.turfx.owner.turf.dto.AddTurfRequest;
import com.turfx.owner.turf.dto.OwnerTurfResponse;
import com.turfx.owner.turf.dto.TurfDetailsResponse;
import com.turfx.owner.turf.service.ITurfService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/owner/turfs")
public class TurfController 
{
    private final ITurfService turfService;
    
    public TurfController(ITurfService turfService) 
    {
        this.turfService = turfService;
     
    }
    
//====================================================================================//
//================================ 1. ADD TURF =======================================//
//====================================================================================//  
  
    @PostMapping(value = "/add", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<String> addTurf(
    		
    		@RequestParam Long ownerId,
    		 
            @Valid
            @RequestPart("turf")
            AddTurfRequest request,

            @RequestParam
            MultiValueMap<String, MultipartFile> fileParts) 
    { 	
        // 1. Get all general turf images
        List<MultipartFile> turfImages =fileParts.get("turfImages");

        // 2. Create Map for sport-specific images
        Map<String, MultipartFile> sportImages = new HashMap<>();

        // 3. Extract sport images from multipart parts
        for (Map.Entry<String, List<MultipartFile>> entry: fileParts.entrySet()) 
        {
            String partName = entry.getKey();

            if (partName.startsWith("sportImage_")) 
            {
                String sportName = partName.substring("sportImage_".length());

                List<MultipartFile> uploadedFiles = entry.getValue();

                if (uploadedFiles != null && !uploadedFiles.isEmpty()) 
                {
                    if (uploadedFiles.size() > 1) 
                    {
                        throw new IllegalArgumentException(
                                "Only one image is allowed per sport: "+ sportName);
                    }

                    sportImages.put(
                            sportName,
                            uploadedFiles.get(0));
                }
            }
        }

        // 4. Pass data to service layer
        turfService.addTurf(
        		ownerId,
                request,
                turfImages,
                sportImages);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body("Turf added successfully");
    }
    
//====================================================================================//
//============================= 2. VIEW ALL OWNER TURFS ==============================//
//====================================================================================//
    
    @GetMapping("/view")
    public ResponseEntity<List<OwnerTurfResponse>> getOwnerTurfs(
            @RequestParam Long ownerId) {

        List<OwnerTurfResponse> turfs =
                turfService.getOwnerTurfs(ownerId);

        return ResponseEntity.ok(turfs);
    }
   
//====================================================================================//
//=============================== 3. GET TURF IMAGE ==================================//
//====================================================================================//
 
    @GetMapping(
            value = "/images/{imageId}",
            produces = MediaType.IMAGE_JPEG_VALUE
    )
    public ResponseEntity<byte[]> getTurfImage(
            @PathVariable Long imageId) 
    {
        byte[] image = turfService.getTurfImage(imageId);

        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_JPEG)
                .body(image);
    }
//====================================================================================//
//=============================== 4. GET TURF DETAILS ================================//
//====================================================================================//

  @GetMapping("/details/{turfId}")
  public ResponseEntity<TurfDetailsResponse> getTurfDetails(
          @RequestParam Long ownerId,
          @PathVariable Long turfId)
  {
      // 1. Retrieve details of the selected turf belonging to the owner
      TurfDetailsResponse response =
              turfService.getTurfDetails(ownerId, turfId);

      // 2. Return turf details with HTTP 200 OK
      return ResponseEntity.ok(response);
  }

//====================================================================================//
//=============================== 5. GET SPORT IMAGE =================================//
//====================================================================================//

@GetMapping(
        value = "/sports/images/{sportId}",
        produces = MediaType.IMAGE_JPEG_VALUE
)
public ResponseEntity<byte[]> getSportImage(
        @PathVariable Long sportId)
{
    // 1. Retrieve sport image using sport ID
    byte[] image = turfService.getSportImage(sportId);

    // 2. Return sport image bytes with HTTP 200 OK
    return ResponseEntity.ok()
            .contentType(MediaType.IMAGE_JPEG)
            .body(image);
}
  
}
