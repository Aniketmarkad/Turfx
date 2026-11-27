package com.turfx.owner.turf.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.turfx.owner.turf.entity.Turf;

public interface TurfRepository extends JpaRepository<Turf, Long> 
{
	List<Turf> findByOwner_Id(Long ownerId);
}
