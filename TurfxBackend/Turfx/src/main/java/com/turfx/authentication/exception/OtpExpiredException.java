package com.turfx.authentication.exception;

public class OtpExpiredException extends RuntimeException
{

    public OtpExpiredException(String message) 
    {
        super(message);
    }
}