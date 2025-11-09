package com.demo.application.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.demo.application.model.Users;

@Service
public class userservice {
	
	@Autowired
	public AuthenticationManager authManager;
	
	@Autowired
	public JWTtokenservice tokenService;

	public String verify(Users user) {
		
		Authentication authentication = 
				authManager.authenticate(new UsernamePasswordAuthenticationToken(user.getEmail(), user.getPassword()));
		
		if(authentication.isAuthenticated())
		{
			return tokenService.generateToken(user.getEmail());
		}
		
		return "fail";
	}

}
