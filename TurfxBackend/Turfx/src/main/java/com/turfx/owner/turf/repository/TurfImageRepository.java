package com.turfx.owner.turf.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.turfx.owner.turf.entity.TurfImage;

public interface TurfImageRepository extends JpaRepository<TurfImage, Long> 
{
	Optional<TurfImage> findFirstByTurf_IdOrderByIdAsc(Long turfId);
}
