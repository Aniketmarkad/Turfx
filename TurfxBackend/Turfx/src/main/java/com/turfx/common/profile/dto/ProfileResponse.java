package com.turfx.common.profile.dto;

import com.turfx.user.enums.Role;
import lombok.Data;

@Data
public class ProfileResponse 
{
	private String fullName;
    private String mobileNumber;
    private String email;
    private Role role;
}
