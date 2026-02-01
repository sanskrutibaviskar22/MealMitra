package com.tiffinwala.Service;


import com.tiffinwala.Dto.CreateOrderDTO;
import com.tiffinwala.Dto.OrderItemRequestDTO;
import com.tiffinwala.Entity.*;
import com.tiffinwala.Repository.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepo;
    private final OrderItemRepository orderItemRepo;
    private final MenuRepository menuRepo;
    private final CustomerRepository customerRepo;
    private final HomemakerRepository homemakerRepo;

    public OrderService(OrderRepository orderRepo,
                        OrderItemRepository orderItemRepo,
                        MenuRepository menuRepo,
                        CustomerRepository customerRepo,
                        HomemakerRepository homemakerRepo) {
        this.orderRepo = orderRepo;
        this.orderItemRepo = orderItemRepo;
        this.menuRepo = menuRepo;
        this.customerRepo = customerRepo;
        this.homemakerRepo = homemakerRepo;
    }

    // Email-based order creation
    public Order createOrderByEmail(String email, CreateOrderDTO dto) {
        Customer customer = customerRepo.findByUser_Email(email)
                .orElseThrow(() -> new RuntimeException("Customer not found with email: " + email));

        return createOrder(customer.getId(), dto);
    }

    // ID-based logic
    public Order createOrder(Long customerId, CreateOrderDTO dto) {

        Customer customer = customerRepo.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Homemaker homemaker = homemakerRepo.findById(dto.getHomemakerId())
                .orElseThrow(() -> new RuntimeException("Homemaker not found"));

        Order order = new Order();
        order.setCustomer(customer);
        order.setHomemaker(homemaker);
        order.setStatus("CREATED");
        order.setAmount(0.0);

        order = orderRepo.save(order);

        double total = 0;

        for (OrderItemRequestDTO itemDto : dto.getItems()) {
            Menu menu = menuRepo.findById(itemDto.getMenuId())
                    .orElseThrow(() -> new RuntimeException("Menu not found"));

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setMenu(menu);
            item.setQuantity(itemDto.getQuantity());
            item.setPrice(menu.getPrice() * itemDto.getQuantity());

            total += item.getPrice();
            orderItemRepo.save(item);
        }

        order.setAmount(total);
        return orderRepo.save(order);
    }

    // Email-based fetch
    public List<Order> getCustomerOrdersByEmail(String email) {
        Customer customer = customerRepo.findByUser_Email(email)
                .orElseThrow(() -> new RuntimeException("Customer not found with email: " + email));

        return orderRepo.findByCustomerId(customer.getId());
    }

    // Existing
    public List<Order> getCustomerOrders(Long customerId) {
        return orderRepo.findByCustomerId(customerId);
    }
}
