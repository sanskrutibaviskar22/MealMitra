package com.tiffinwala.Entity;

import com.tiffinwala.Entity.Homemaker;
import jakarta.persistence.*;
import java.time.LocalDateTime;   // ✅ ADDED
import java.util.List;

@Entity
@Table(name = "menu")
public class Menu {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String foodName;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private Integer quantity;

    // ✅ ADDED: creation time
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "homemaker_id", nullable = false)
    private Homemaker homemaker;

    public Menu() {}

    // ✅ ADDED: auto set time when meal is saved
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    // Getters & Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFoodName() {
        return foodName;
    }

    public void setFoodName(String foodName) {
        this.foodName = foodName;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    // ✅ ADDED getter only
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public Homemaker getHomemaker() {
        return homemaker;
    }

    public void setHomemaker(Homemaker homemaker) {
        this.homemaker = homemaker;
    }
}
