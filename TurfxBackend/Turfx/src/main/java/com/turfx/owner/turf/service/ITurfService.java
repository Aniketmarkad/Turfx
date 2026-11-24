package com.turfx.owner.turf.service;

import java.util.List;
import java.util.Map;

import org.springframework.web.multipart.MultipartFile;

import com.turfx.owner.turf.dto.AddTurfRequest;

public interface ITurfService 
{

    void addTurf(
            AddTurfRequest request,
            List<MultipartFile> turfImages,
            Map<String, MultipartFile> sportImages
    );
}