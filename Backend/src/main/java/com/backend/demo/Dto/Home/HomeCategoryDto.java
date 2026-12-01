package com.backend.demo.Dto.Home;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class HomeCategoryDto {
    private Long id;
    private String category;
    private long productCount;
}
