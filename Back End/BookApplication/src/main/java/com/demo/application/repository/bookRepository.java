package com.demo.application.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.demo.application.model.book;
@Repository
public interface bookRepository extends JpaRepository<book, Integer> {
  List<book> findByNameContainingIgnoreCase(String name);
	
}
