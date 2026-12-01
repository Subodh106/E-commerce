package com.backend.demo.Dto.Home;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@AllArgsConstructor
public class HomeProductDto {
    private long id;
    private String productName;
    private String description;
    private BigDecimal price;
    private int stock;
    private String imageUrl;
}
