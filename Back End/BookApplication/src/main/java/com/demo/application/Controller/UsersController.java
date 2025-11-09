package com.demo.application.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.application.model.Users;
import com.demo.application.repository.UsersRepo;
import com.demo.application.service.userservice;

@RestController
@RequestMapping
@CrossOrigin(origins = "http://localhost:4200")
public class UsersController {	
	
	
	private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);
	
	@Autowired
	private UsersRepo dao;
	
	@Autowired
	private userservice service;
	
	
	@GetMapping("/getAllUsers")
	private List<Users> getAllUsers()
	{
		return dao.findAll();
	}
	
//	@GetMapping("/getUserByEmail/{email}")
//	private List<Users> getUserByEmail(@PathVariable String email)
//	{
//		return dao.findByEmail(email);
//		return service.verify(email);
//	}
	
	
	@PostMapping("/login")
	private String login(@RequestBody Users user)
	{
		
		return service.verify(user);
	}
	
	@PostMapping("/userRegistering")
	public Users userRegistering(@RequestBody Users user)
	{
		user.setPassword(encoder.encode(user.getPassword()));
		return dao.save(user);
		
	}

}
