package com.turfx.common.profile.service.impl;

import org.springframework.stereotype.Service;

import com.turfx.common.exception.ResourceNotFoundException;
import com.turfx.common.profile.dto.ProfileResponse;
import com.turfx.common.profile.service.IUserProfile;
import com.turfx.user.entity.User;
import com.turfx.user.repository.UserRepository;

@Service
public class UserProfileImpl implements IUserProfile 
{
	private final UserRepository userRepository;

    public UserProfileImpl(UserRepository userRepository) 
    {
        this.userRepository = userRepository;
    }


	@Override
	public ProfileResponse getProfile(String email) 
	{
		String normalizedEmail = email.trim().toLowerCase();

        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        ProfileResponse response = new ProfileResponse();

        response.setFullName(user.getFullName());
        response.setMobileNumber(user.getMobileNumber());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());

        return response;
	    
	}

}
