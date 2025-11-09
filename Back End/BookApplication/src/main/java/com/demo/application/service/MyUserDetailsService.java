package com.demo.application.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.demo.application.model.Users;
import com.demo.application.repository.UsersRepo;
@Service

public class MyUserDetailsService implements UserDetailsService{
	
	@Autowired
	private UsersRepo dao;
	

	@Override
	public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
		
		List<Users> user =dao.findByEmail(email);
		System.out.println(user.get(0));
		
		if(user == null)
		{
			System.out.println("User not found");
			throw new UsernameNotFoundException("User not found");
		}
		
		return new UserPrinciple(user.get(0));
	}

}
