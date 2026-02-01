package com.tiffinwala.Service;

import com.tiffinwala.Entity.*;
import com.tiffinwala.Repository.*;
import com.tiffinwala.Dto.FeedbackRequestDTO;
import org.springframework.stereotype.Service;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepo;
    private final OrderRepository orderRepo;
    private final CustomerRepository customerRepo;

    public FeedbackService(FeedbackRepository feedbackRepo,
                           OrderRepository orderRepo,
                           CustomerRepository customerRepo) {
        this.feedbackRepo = feedbackRepo;
        this.orderRepo = orderRepo;
        this.customerRepo = customerRepo;
    }

    // Use EMAIL instead of ID
    public Feedback giveFeedbackByEmail(String email, FeedbackRequestDTO dto) {

        // Find customer using JWT email
        Customer customer = customerRepo.findByUser_Email(email)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        // Find order
        Order order = orderRepo.findById(dto.getOrderId())
                .orElseThrow(() -> new RuntimeException("Order not found"));

        // Security check — customer owns this order
        if (!order.getCustomer().getId().equals(customer.getId())) {
            throw new RuntimeException("You can only review your own orders");
        }

        // 4️⃣ Save feedback
        Feedback fb = new Feedback();
        fb.setOrder(order);
        fb.setCustomer(customer);
        fb.setHomemaker(order.getHomemaker());
        fb.setRating(dto.getRating());
        fb.setComment(dto.getComment());

        return feedbackRepo.save(fb);
    }
}
