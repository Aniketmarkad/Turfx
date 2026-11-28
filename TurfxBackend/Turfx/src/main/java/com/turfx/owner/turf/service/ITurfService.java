package com.turfx.owner.turf.service;

import java.util.List;
import java.util.Map;

import org.springframework.web.multipart.MultipartFile;

import com.turfx.owner.turf.dto.AddTurfRequest;
import com.turfx.owner.turf.dto.OwnerTurfResponse;

public interface ITurfService 
{

    void addTurf(
    		Long ownerId,
            AddTurfRequest request,
            List<MultipartFile> turfImages,
            Map<String, MultipartFile> sportImages
    );
    
    List<OwnerTurfResponse> getOwnerTurfs(Long ownerId);
    
    byte[] getTurfImage(Long imageId);
}