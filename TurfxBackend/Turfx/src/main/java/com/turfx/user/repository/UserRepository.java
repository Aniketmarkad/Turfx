package com.turfx.user.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.turfx.user.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> 
{

	   Optional<User> findByEmail(String email);

	    Optional<User> findByMobileNumber(String mobileNumber);

	    boolean existsByEmail(String email);

	    boolean existsByMobileNumber(String mobileNumber);
}
