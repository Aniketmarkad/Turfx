package com.turfx.owner.turf.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.turfx.owner.turf.entity.Turf;

public interface TurfRepository extends JpaRepository<Turf, Long>
{
    // 1. Find all turfs belonging to a particular owner
    List<Turf> findByOwner_Id(Long ownerId);

    // 2. Find a particular turf belonging to a particular owner
    //    Both Turf ID and Owner ID must match
    Optional<Turf> findByIdAndOwner_Id(Long turfId, Long ownerId);
}