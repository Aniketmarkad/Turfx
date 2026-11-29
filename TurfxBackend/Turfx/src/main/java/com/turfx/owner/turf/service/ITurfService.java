package com.turfx.owner.turf.service;

import java.util.List;
import java.util.Map;

import org.springframework.web.multipart.MultipartFile;

import com.turfx.owner.turf.dto.AddTurfRequest;
import com.turfx.owner.turf.dto.OwnerTurfResponse;
import com.turfx.owner.turf.dto.TurfDetailsResponse;

public interface ITurfService 
{
	//1 . this method add turf 
    void addTurf(
    		Long ownerId,
            AddTurfRequest request,
            List<MultipartFile> turfImages,
            Map<String, MultipartFile> sportImages
    );
    //2. this load owner turf list
    List<OwnerTurfResponse> getOwnerTurfs(Long ownerId);
    
    //3. this method load images from url
    byte[] getTurfImage(Long imageId);
    
    //4. Get complete details of a selected turf
    TurfDetailsResponse getTurfDetails(Long ownerId, Long turfId);
    
    //5. Retrieve sport image using sport ID
    byte[] getSportImage(Long sportId);
    
    
}