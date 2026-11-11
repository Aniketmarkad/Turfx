package com.turfx.authentication.exception;

public class InvalidCredentialsException extends RuntimeException 
{

    public InvalidCredentialsException(String message) 
    {
        super(message);
    }
}