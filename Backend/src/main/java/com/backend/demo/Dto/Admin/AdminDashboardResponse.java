package com.backend.demo.Dto.Admin;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class AdminDashboardResponse {
    private long totalProducts;
    private long totalOrders;
    private long totalUsers;
    private long pendingOrders;
    private long lowStockProducts;
    private BigDecimal totalRevenue;
}
