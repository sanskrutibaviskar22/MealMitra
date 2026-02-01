package com.tiffinwala.Controller;


import com.tiffinwala.Entity.Feedback;
import com.tiffinwala.Dto.FeedbackRequestDTO;
import com.tiffinwala.Service.FeedbackService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customer")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @PostMapping("/feedback")
    public ResponseEntity<Feedback> giveFeedback(@RequestBody FeedbackRequestDTO dto,
                                                 Authentication auth) {

        String email = auth.getName(); // JWT gives email
        return ResponseEntity.ok(feedbackService.giveFeedbackByEmail(email, dto));
    }
}

