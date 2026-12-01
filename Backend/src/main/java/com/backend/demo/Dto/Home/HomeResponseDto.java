package com.backend.demo.Dto.Home;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class HomeResponseDto {
    private List<HomeProductDto> featuredProducts;
    private List<HomeCategoryDto> categories;
}
