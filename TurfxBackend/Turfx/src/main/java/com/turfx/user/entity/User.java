package com.turfx.user.entity;

import java.time.LocalDateTime;

import com.turfx.user.enums.Role;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class User 
{
	 @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;

	    @Column(name = "full_name", nullable = false, length = 100)
	    private String fullName;

	    @Column(name = "mobile_number", nullable = false, unique = true, length = 15)
	    private String mobileNumber;

	    @Column(nullable = false, unique = true, length = 150)
	    private String email;

	    @Column(nullable = false)
	    private String password;

	    @Enumerated(EnumType.STRING)
	    @Column(nullable = false, length = 20)
	    private Role role;

	    @Column(name = "email_verified", nullable = false)
	    private boolean emailVerified = false;

	    @Column(name = "created_at", nullable = false, updatable = false)
	    private LocalDateTime createdAt = LocalDateTime.now();

	
}
