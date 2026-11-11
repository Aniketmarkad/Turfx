package com.turfx.authentication.service;

import com.turfx.authentication.dto.LoginRequest;
import com.turfx.authentication.dto.LoginResponse;
import com.turfx.authentication.dto.RegisterRequest;
import com.turfx.authentication.dto.ResendOtpRequest;
import com.turfx.authentication.dto.VerifyEmailOtpRequest;

public interface IAuthService 
{
	String registerUser(RegisterRequest request);

    String verifyEmailOtp(VerifyEmailOtpRequest request);
    
    LoginResponse loginUser(LoginRequest request);
    
    String resendOtp(ResendOtpRequest request);
}
