package com.tiffinwala.Controller;

import com.tiffinwala.Entity.Delivery;
import com.tiffinwala.Entity.DeliveryBoy;
import com.tiffinwala.Repository.DeliveryBoyRepository;
import com.tiffinwala.Repository.DeliveryRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/delivery")
public class DeliveryController {

    private final DeliveryRepository deliveryRepo;
    private final DeliveryBoyRepository deliveryBoyRepo;

    public DeliveryController(DeliveryRepository deliveryRepo,
                              DeliveryBoyRepository deliveryBoyRepo) {
        this.deliveryRepo = deliveryRepo;
        this.deliveryBoyRepo = deliveryBoyRepo;
    }

    // Get all deliveries assigned to logged-in delivery boy
    @GetMapping("/my-orders")
    public ResponseEntity<List<Delivery>> myDeliveries(Authentication auth) {

        // 1️⃣ JWT se email milta hai
        String email = auth.getName();

        // 2️⃣ DeliveryBoy profile nikaalo using user email
        DeliveryBoy boy = deliveryBoyRepo.findByUser_Email(email)
                .orElseThrow(() -> new RuntimeException("Delivery boy profile not found"));

        // 3️⃣ delivery_boy_id se deliveries lao
        List<Delivery> list =
                deliveryRepo.findByDeliveryBoyId(boy.getId());

        return ResponseEntity.ok(list);
    }

    // 🔹 Verify OTP and complete delivery
    @PostMapping("/complete/{deliveryId}")
    public ResponseEntity<String> completeDelivery(@PathVariable Long deliveryId,
                                                   @RequestParam String otp,
                                                   Authentication auth) {

        // JWT se email milta hai
        String email = auth.getName();

        // DeliveryBoy profile nikaalo
        DeliveryBoy boy = deliveryBoyRepo.findByUser_Email(email)
                .orElseThrow(() -> new RuntimeException("Delivery boy profile not found"));

        Delivery delivery = deliveryRepo.findById(deliveryId)
                .orElseThrow(() -> new RuntimeException("Delivery not found"));

        //Security check — same delivery boy hi complete kar sakta hai
        if (delivery.getDeliveryBoy() == null ||
            !delivery.getDeliveryBoy().getId().equals(boy.getId())) {
            return ResponseEntity.status(403).body("Not authorized for this delivery");
        }

        if (!delivery.getOtp().equals(otp)) {
            return ResponseEntity.badRequest().body("Invalid OTP");
        }

        delivery.getOrder().setStatus("DELIVERED");
        deliveryRepo.save(delivery);

        return ResponseEntity.ok("Order delivered successfully");
    }
}
