package com.demo.application.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.application.model.book;
import com.demo.application.repository.bookRepository;

@RestController
@RequestMapping("/book")
@CrossOrigin(origins = "http://localhost:4200")
public class bookController {
	@Autowired
	private bookRepository dao;
	
	@GetMapping("/getBooks")
	
 public List<book> getAllBooks()
{
	return dao.findAll();
}
 
 @PostMapping("/addbook")
 public book addBook(@RequestBody book bok)
 {
	 return dao.save(bok);
 }
 
 @GetMapping("/getById/{id}")
 public Optional<book> getByID(@PathVariable int id)
 {
	return dao.findById(id);
 }
 
 @PutMapping("/UpdateBook/{id}")
 public book updateBook( @PathVariable int id, @RequestBody book bk)
 {
	 Optional<book> bk1=dao.findById(id);
	book bk2= bk1.get();
	 
	bk2.setId(bk.getId());
	bk2.setName(bk.getName());
	bk2.setAuthour(bk.getAuthour());
	bk2.setPrice(bk.getPrice());
	
	 
	 return dao.save(bk2);
 }
 
 @GetMapping("/search/{namefromui}")
 public List<book> searchBook(@PathVariable String namefromui )
 {
	 return dao.findByNameContainingIgnoreCase(namefromui);
 }

}
