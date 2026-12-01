package com.backend.demo.Service;

import com.backend.demo.Dto.Admin.AdminDashboardResponse;
import com.backend.demo.Dto.User.AdminUserResponse;
import com.backend.demo.Dto.Auth.RegisterUserDto;
import com.backend.demo.Entities.Order;
import com.backend.demo.Entities.OrderStatus;
import com.backend.demo.Entities.Role;
import com.backend.demo.Entities.User;
import com.backend.demo.Exception.Custom.DuplicatedValueException;
import com.backend.demo.Repository.OrderRepository;
import com.backend.demo.Repository.ProductRepository;
import com.backend.demo.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional(readOnly = true)
    public AdminDashboardResponse getDashboard() {
        var orders = orderRepository.findAll();
        AdminDashboardResponse dashboard = new AdminDashboardResponse();
        dashboard.setTotalProducts(productRepository.count());
        dashboard.setTotalOrders(orders.size());
        dashboard.setTotalUsers(userRepository.count());
        dashboard.setPendingOrders(orders.stream()
                .filter(order -> order.getOrderStatus() == OrderStatus.Pending)
                .count());
        dashboard.setLowStockProducts(productRepository.countByStockLessThanEqual(10));
        dashboard.setTotalRevenue(orders.stream()
                .filter(order -> order.getOrderStatus() != OrderStatus.Cancelled
                        && order.getOrderStatus() != OrderStatus.Refunded)
                .map(Order::getTotalAmount)
                .filter(amount -> amount != null)
                .reduce(BigDecimal.ZERO, BigDecimal::add));
        return dashboard;
    }

    @Transactional(readOnly = true)
    public List<AdminUserResponse> getUsers() {
        return userRepository.findAll(Sort.by(Sort.Direction.ASC, "username")).stream()
                .map(user -> new AdminUserResponse(
                        user.getId(),
                        user.getUsername(),
                        user.getEmail(),
                        user.getRole()))
                .toList();
    }

    public AdminUserResponse createAdmin(RegisterUserDto request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicatedValueException("Email Already Exist");
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicatedValueException("Username Already Exist");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.ADMIN);
        User savedUser = userRepository.save(user);

        return new AdminUserResponse(
                savedUser.getId(),
                savedUser.getUsername(),
                savedUser.getEmail(),
                savedUser.getRole());
    }
}
