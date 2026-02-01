package com.tiffinwala.Controller;


import com.tiffinwala.Dto.CreateOrderDTO;
import com.tiffinwala.Entity.Order;
import com.tiffinwala.Service.OrderService;
import org.springframework.stereotype.Service;



import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/customer")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/order")
    public ResponseEntity<Order> createOrder(@RequestBody CreateOrderDTO dto,
                                             Authentication auth) {

        String email = auth.getName(); // this is customer@test.com
        Order order = orderService.createOrderByEmail(email, dto);
        return ResponseEntity.ok(order);
    }

    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getOrders(Authentication auth) {
        String email = auth.getName();
        return ResponseEntity.ok(orderService.getCustomerOrdersByEmail(email));
    }


}
