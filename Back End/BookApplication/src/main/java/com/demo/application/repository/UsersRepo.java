 package com.demo.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.demo.application.model.Users;
import java.util.List;


@Repository
public interface UsersRepo extends JpaRepository<Users, Integer> {
	
	List<Users> findByEmail(String email);

}
