package com.turfx.common.profile.service;

import com.turfx.common.profile.dto.ProfileResponse;

public interface IUserProfile 
{
	ProfileResponse getProfile(String email);
}
