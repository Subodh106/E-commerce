package com.backend.demo.Controller;

import com.backend.demo.Common.ApiResponse;
import com.backend.demo.Dto.Admin.AdminDashboardResponse;
import com.backend.demo.Dto.Order.OrderResponse;
import com.backend.demo.Dto.Order.UpdateOrderStatusDto;
import com.backend.demo.Dto.Auth.RegisterUserDto;
import com.backend.demo.Dto.User.AdminUserResponse;
import com.backend.demo.Service.AdminService;
import com.backend.demo.Service.OrderService;
import com.backend.demo.Service.ProductService;
import com.backend.demo.Dto.Product.ProductResponseDto;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
public class AdminController {
    private final AdminService adminService;
    private final OrderService orderService;
    private final ProductService productService;

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<AdminDashboardResponse>> getDashboard() {
        return ResponseEntity.ok(new ApiResponse<>("Dashboard loaded successfully", adminService.getDashboard()));
    }

    @GetMapping("/orders")
    public ResponseEntity<ApiResponse<List<OrderResponse>>> getOrders() {
        return ResponseEntity.ok(new ApiResponse<>("Orders loaded successfully", orderService.getAllOrdersForAdmin()));
    }

    @GetMapping("/products")
    public ResponseEntity<ApiResponse<List<ProductResponseDto>>> getProducts() {
        return ResponseEntity.ok(new ApiResponse<>("Products loaded successfully", productService.getAllProductsForAdmin()));
    }

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<List<AdminUserResponse>>> getUsers() {
        return ResponseEntity.ok(new ApiResponse<>("Users loaded successfully", adminService.getUsers()));
    }

    @PostMapping("/users")
    public ResponseEntity<ApiResponse<AdminUserResponse>> createAdmin(@Valid @RequestBody RegisterUserDto request) {
        AdminUserResponse response = adminService.createAdmin(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>("Admin account created successfully", response));
    }

    @PatchMapping("/orders/{orderId}/status")
    public ResponseEntity<ApiResponse<OrderResponse>> updateOrderStatus(
            @PathVariable Long orderId,
            @Valid @RequestBody UpdateOrderStatusDto request) {
        OrderResponse response = orderService.updateOrderStatus(orderId, request.getStatus());
        return ResponseEntity.status(HttpStatus.OK)
                .body(new ApiResponse<>("Order status updated successfully", response));
    }
}
