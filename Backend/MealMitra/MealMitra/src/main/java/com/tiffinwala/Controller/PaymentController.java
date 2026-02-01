package com.tiffinwala.Controller;

import com.tiffinwala.Entity.Payment;
import com.tiffinwala.Dto.PaymentRequestDTO;
import com.tiffinwala.Service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customer")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/pay")
    public ResponseEntity<Payment> pay(@RequestBody PaymentRequestDTO dto,
                                        Authentication auth) {

        Long userId = Long.parseLong(auth.getName());
        Payment payment = paymentService.pay(userId, dto);
        return ResponseEntity.ok(payment);
    }
}
