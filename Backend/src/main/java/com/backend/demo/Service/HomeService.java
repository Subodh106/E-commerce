package com.backend.demo.Service;

import com.backend.demo.Dto.Home.HomeCategoryDto;
import com.backend.demo.Dto.Home.HomeProductDto;
import com.backend.demo.Dto.Home.HomeResponseDto;
import com.backend.demo.Entities.Product;
import com.backend.demo.Repository.CategoryRepository;
import com.backend.demo.Repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HomeService {
    private static final int FEATURED_PRODUCT_COUNT = 8;

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    @Transactional(readOnly = true)
    public HomeResponseDto getHomeData() {
        List<HomeProductDto> featuredProducts = productRepository.findAll(
                        PageRequest.of(0, FEATURED_PRODUCT_COUNT, Sort.by(Sort.Direction.DESC, "createdAt")))
                .getContent()
                .stream()
                .map(this::toHomeProduct)
                .toList();

        List<HomeCategoryDto> categories = categoryRepository.findAll(Sort.by(Sort.Direction.ASC, "name"))
                .stream()
                .map(category -> new HomeCategoryDto(
                        category.getId(),
                        category.getName(),
                        productRepository.countByCategory_Id(category.getId())))
                .toList();

        return new HomeResponseDto(featuredProducts, categories);
    }

    private HomeProductDto toHomeProduct(Product product) {
        return new HomeProductDto(
                product.getId(),
                product.getProductName(),
                product.getDescription(),
                product.getPrice(),
                product.getStock(),
                product.getImageUrl());
    }
}
