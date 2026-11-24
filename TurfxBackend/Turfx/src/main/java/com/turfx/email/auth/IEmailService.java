package com.turfx.email.auth;

public interface IEmailService 
{
	void sendOtpEmail(String toEmail, String otp);
}
