package com.backend.demo.Dto.Product;

import com.backend.demo.Dto.Category.CategorySummaryDto;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class ProductResponseDto {
    private  long id;
    private String productName;
    private String description;
    private BigDecimal price;
    private int stock;
    private CategorySummaryDto category;
    private String imageUrl;
}
