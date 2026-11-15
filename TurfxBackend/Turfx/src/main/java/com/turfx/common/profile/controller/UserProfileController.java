package com.turfx.common.profile.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.turfx.common.profile.dto.ProfileResponse;
import com.turfx.common.profile.service.IUserProfile;

@RestController
@RequestMapping("/api/profile")
public class UserProfileController 
{

    private final IUserProfile userProfile;

    public UserProfileController(IUserProfile userProfile) 
    {
        this.userProfile = userProfile;
    }

    @GetMapping
    public ResponseEntity<ProfileResponse> getProfile(
            @RequestParam String email) 
    {

        ProfileResponse response = userProfile.getProfile(email);
        return ResponseEntity.ok(response);
    }
}