package com.demo.application.model;

import org.hibernate.annotations.GenericGenerator;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="book_table")
public class book {
	@Id
	@GenericGenerator(name="ref", strategy = "increment")
	@GeneratedValue(generator = "ref")
	@Column(name="book_id")
	private int id;
	@Column(name="book_name")
	private String name;
	@Column(name="book_author")
	private String authour;
	@Column(name="book_price")
	private int price;
	
	
	

	public book() {
		// TODO Auto-generated constructor stub
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getAuthour() {
		return authour;
	}

	public void setAuthour(String authour) {
		this.authour = authour;
	}

	public int getPrice() {
		return price;
	}

	public void setPrice(int price) {
		this.price = price;
	}

	@Override
	public String toString() {
		return "book [id=" + id + ", name=" + name + ", authour=" + authour + ", price=" + price + "]";
	}
	
	

}
