package com.turfx.authentication.service;

public interface IOtpService 
{
	 String generateOtp();

	 long calculateExpiryTime();
}
