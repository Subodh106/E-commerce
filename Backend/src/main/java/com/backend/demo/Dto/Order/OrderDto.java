package com.backend.demo.Dto.Order;

import com.backend.demo.Dto.Address.AddressDto;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@RequiredArgsConstructor
public class OrderDto {
    @NotEmpty
    @NotNull
    private Long[] cartItemId;
    @NotNull
    @Valid
    private AddressDto billingAddress;
    @NotNull
    @Valid
    private AddressDto shippingAddress;
    private boolean sameBillingAsShipping;
}
