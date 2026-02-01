package com.tiffinwala.Dto;


import com.tiffinwala.Entity.PaymentMethod;

public class PaymentRequestDTO {

    private Long orderId;
    private PaymentMethod paymentMethod;

    public PaymentRequestDTO() {}

    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }
}

