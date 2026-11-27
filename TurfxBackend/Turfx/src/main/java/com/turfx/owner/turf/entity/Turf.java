package com.turfx.owner.turf.entity;

import com.turfx.user.entity.User;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "turfs")
@Data
public class Turf 
{
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Column(name = "turf_name", nullable = false, length = 100)
	private String turfName;

	@Column(nullable = false, length = 100)
	private String location;

	@Column(nullable = false, length = 500)
	private String address;

	@Column(nullable = false, length = 50)
	private String timing;
	
	@ManyToOne
	@JoinColumn(name = "owner_id", nullable = false)
	private User owner;
	
}
