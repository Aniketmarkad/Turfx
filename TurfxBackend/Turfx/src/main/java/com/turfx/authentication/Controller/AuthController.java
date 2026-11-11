package com.turfx.authentication.Controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.turfx.authentication.dto.LoginRequest;
import com.turfx.authentication.dto.LoginResponse;
import com.turfx.authentication.dto.RegisterRequest;
import com.turfx.authentication.dto.ResendOtpRequest;
import com.turfx.authentication.dto.VerifyEmailOtpRequest;
import com.turfx.authentication.service.IAuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class AuthController 
{

    private final IAuthService userService;

    // 1. Register user and send OTP
    @PostMapping("/register")
    public String registerUser(@Valid @RequestBody RegisterRequest request) 
    {

        return userService.registerUser(request);
    }

    // 2. Verify email OTP
    @PostMapping("/verify-email")
    public String verifyEmailOtp(@Valid @RequestBody VerifyEmailOtpRequest request)
    {

        return userService.verifyEmailOtp(request);
    }
    
    // 3. Login user
    @PostMapping("/login")
    public LoginResponse loginUser(@Valid @RequestBody LoginRequest request)
    {
        return userService.loginUser(request);
    }

    // 4. Resend OTP
    @PostMapping("/resend-otp")
    public String resendOtp(@Valid @RequestBody ResendOtpRequest request)
    {

        return userService.resendOtp(request);
    }
}