package com.turfx.owner.turf.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.turfx.owner.turf.entity.TurfImage;

public interface TurfImageRepository extends JpaRepository<TurfImage, Long>
{
    // 1. Find the first image of a particular turf
    //    Used for displaying a single image in the View All Turfs list
    Optional<TurfImage> findFirstByTurf_IdOrderByIdAsc(Long turfId);

    // 2. Find all images belonging to a particular turf
    //    Used for displaying the complete image gallery in Turf Details
    List<TurfImage> findByTurf_IdOrderByIdAsc(Long turfId);
}