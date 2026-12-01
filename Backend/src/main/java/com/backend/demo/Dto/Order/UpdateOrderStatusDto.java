package com.backend.demo.Dto.Order;

import com.backend.demo.Entities.OrderStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateOrderStatusDto {
    @NotNull
    private OrderStatus status;
}
