package com.backend.demo.Service;

import com.backend.demo.Dto.Category.CategorySummaryDto;
import com.backend.demo.Dto.Address.AddressDto;
import com.backend.demo.Dto.Order.OrderDto;
import com.backend.demo.Dto.Order.OrderItemResponseDto;
import com.backend.demo.Dto.Order.OrderResponse;
import com.backend.demo.Entities.*;
import com.backend.demo.Exception.Custom.ResourceNotFoundException;
import com.backend.demo.Repository.CartRepository;
import com.backend.demo.Repository.CartItemRepository;
import com.backend.demo.Repository.OrderItemRepository;
import com.backend.demo.Repository.OrderRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Sort;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final OrderItemRepository orderItemRepository;
    private final OrderRepository orderRepository;


    @Transactional
    public OrderResponse placeOrder(OrderDto orderDto, Long userId){
        if (orderDto.getCartItemId() == null || orderDto.getCartItemId().length == 0
                || Arrays.stream(orderDto.getCartItemId()).anyMatch(Objects::isNull)) {
            throw new IllegalArgumentException("Select at least one valid cart item");
        }
        List<Long> requestedItemIds = List.of(orderDto.getCartItemId());
        if (new HashSet<>(requestedItemIds).size() != requestedItemIds.size()) {
            throw new IllegalArgumentException("Cart item IDs must not contain duplicates");
        }

        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));
        List<CartItem> selectedCartItems = cartItemRepository.findAllByIdInAndCart(requestedItemIds, cart);
        if (selectedCartItems.size() != requestedItemIds.size()) {
            throw new ResourceNotFoundException("One or more selected cart items were not found");
        }

        Order order = new Order();
        List<OrderItem> orderItemList = new ArrayList<>();
        order.setCustomerId(userId);
        Date now = new Date();
        order.setOrderDate(now);
        order.setUpdateAt(now);
        order.setOrderStatus(OrderStatus.Pending);
        order.setPaymentType(PaymentType.Cash);
        order.setTrackingNumber("TRK-" + UUID.randomUUID().toString().replace("-", "").toUpperCase(Locale.ROOT));
        order.setOrderItem(orderItemList);

        AddressDto billingAddressDto = orderDto.isSameBillingAsShipping()
                ? orderDto.getShippingAddress()
                : orderDto.getBillingAddress();
        Address billingAddress = new Address();

        billingAddress.setFullName(billingAddressDto.getFullName());
        billingAddress.setPhoneNumber(billingAddressDto.getPhoneNumber());
        billingAddress.setCity(billingAddressDto.getCity());
        billingAddress.setStreet(billingAddressDto.getStreet());
        billingAddress.setPostalCode(billingAddressDto.getPostalCode());

        order.setBillingAddress(billingAddress);

        Address shippingAddress = new Address();

        shippingAddress.setFullName(orderDto.getShippingAddress().getFullName());
        shippingAddress.setPhoneNumber(orderDto.getShippingAddress().getPhoneNumber());
        shippingAddress.setCity(orderDto.getShippingAddress().getCity());
        shippingAddress.setStreet(orderDto.getShippingAddress().getStreet());
        shippingAddress.setPostalCode(orderDto.getShippingAddress().getPostalCode());

        order.setShippingAddress(shippingAddress);

        Order savedOrder = orderRepository.save(order);

        BigDecimal subtotal = BigDecimal.ZERO;
        for(CartItem cartItem:selectedCartItems) {
            OrderItem orderItems = new OrderItem();
            orderItems.setProductId(cartItem.getProductId());
            orderItems.setQuantity(cartItem.getQuantity());
            orderItems.setPrice(cartItem.getPrice());
            orderItems.setCategory(cartItem.getCategory());
            orderItems.setOrderId(savedOrder);
            orderItems.setCreatedAt(now);
            orderItems.setUpdatedAt(now);
            orderItemList.add(orderItems);
            orderItemRepository.save(orderItems);
            subtotal = subtotal.add(cartItem.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity())));
        }

        order.setSubTotal(subtotal);
        order.setTotalAmount(subtotal);

        cart.getCartItems().removeAll(selectedCartItems);
        cart.setSubTotal(cart.getCartItems().stream()
                .map(item -> item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add));
        cart.setUpdated_at(now);

        return buildOrderResponse(order);
    }

    @Transactional
    public void cancelOrder(Long orderId, Long userId){
        Order order = orderRepository.findByIdAndCustomerId(orderId,userId).orElseThrow();
        if(order.getOrderStatus()!=OrderStatus.Pending){
            throw new IllegalStateException("Order cannot be cancelled");
        }
        order.setOrderStatus(OrderStatus.Cancelled);
        order.setUpdateAt(new Date());
    }

    public List<OrderResponse> getAllOrder(Long userId) {
        List<Order> orders = orderRepository.findByCustomerId(userId).orElseThrow();
        List<OrderResponse> orderResponseList = new ArrayList<>();
        for(Order order:orders){
            OrderResponse orderResponse = buildOrderResponse(order);
            orderResponseList.add(orderResponse);
        }
        return orderResponseList;
    }

    @Transactional
    public List<OrderResponse> getAllOrdersForAdmin() {
        return orderRepository.findAll(Sort.by(Sort.Direction.DESC, "orderDate"))
                .stream()
                .map(this::buildOrderResponse)
                .toList();
    }

    @Transactional
    public OrderResponse updateOrderStatus(Long orderId, OrderStatus status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        order.setOrderStatus(status);
        order.setUpdateAt(new Date());
        return buildOrderResponse(order);
    }

    private OrderResponse buildOrderResponse(Order order){
        OrderResponse orderResponse = new OrderResponse();
        orderResponse.setId(order.getId());
        orderResponse.setCustomerId(order.getCustomerId());
        orderResponse.setOrderDate(order.getOrderDate());
        orderResponse.setOrderStatus(order.getOrderStatus());
        orderResponse.setSubTotal(order.getSubTotal());
        orderResponse.setTotalAmount(order.getTotalAmount());
        orderResponse.setPaymentType(order.getPaymentType());
        List<OrderItemResponseDto> orderItemResponseList = new ArrayList<>();
        for(OrderItem orderItem : order.getOrderItem()){
            OrderItemResponseDto orderItemResponse = new OrderItemResponseDto();
            orderItemResponse.setId(orderItem.getId());

            orderItemResponse.setOrderId(orderItem.getOrderId().getId());
            orderItemResponse.setProductId(orderItem.getProductId());
            orderItemResponse.setQuantity(orderItem.getQuantity());
            CategorySummaryDto categorySummaryDto = new CategorySummaryDto();
            categorySummaryDto.setId(orderItem.getCategory().getId());
            categorySummaryDto.setName(orderItem.getCategory().getName());
            orderItemResponse.setCategory(categorySummaryDto);
            orderItemResponse.setPrice(orderItem.getPrice());
            orderItemResponse.setCreatedAt(orderItem.getCreatedAt());
            orderItemResponse.setUpdateAt(orderItem.getUpdatedAt());
            orderItemResponseList.add(orderItemResponse);
        }
        orderResponse.setOrderItem(orderItemResponseList);
        orderResponse.setTrackingNumber(order.getTrackingNumber());
        orderResponse.setUpdatedAt(order.getUpdateAt());
        return orderResponse;
    }

}
