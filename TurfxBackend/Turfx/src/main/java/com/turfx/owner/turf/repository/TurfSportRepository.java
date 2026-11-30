package com.turfx.owner.turf.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.turfx.owner.turf.entity.TurfSport;

public interface TurfSportRepository extends JpaRepository<TurfSport, Long>
{
    // 1. Find all sports belonging to a particular turf
    //    Retrieves sport name, price and sport image 
	//    Used for displaying available sports in Turf Details
    List<TurfSport> findByTurf_IdOrderByIdAsc(Long turfId);
    
 // 2. Find turf operating timing using sport ID
    @Query("SELECT ts.turf.timing FROM TurfSport ts WHERE ts.id = :turfSportId")
    String findTurfTimingBySportId(@Param("turfSportId") Long turfSportId);
}