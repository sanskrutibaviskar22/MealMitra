package com.tiffinwala.Dto;

import java.util.List;

public class CreateOrderDTO {

    private Long homemakerId;
    private List<OrderItemRequestDTO> items;

    public CreateOrderDTO() {}

    public Long getHomemakerId() {
        return homemakerId;
    }

    public void setHomemakerId(Long homemakerId) {
        this.homemakerId = homemakerId;
    }

    public List<OrderItemRequestDTO> getItems() {
        return items;
    }

    public void setItems(List<OrderItemRequestDTO> items) {
        this.items = items;
    }
}