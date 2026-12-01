package com.backend.demo.Service;

import com.backend.demo.Dto.Cart.CartItemDto;
import com.backend.demo.Dto.Cart.CartItemResponseDto;
import com.backend.demo.Dto.Cart.CartResponseDto;
import com.backend.demo.Dto.Category.CategorySummaryDto;
import com.backend.demo.Entities.Cart;
import com.backend.demo.Entities.CartItem;
import com.backend.demo.Entities.Product;
import com.backend.demo.Exception.Custom.ResourceNotFoundException;
import com.backend.demo.Repository.CartItemRepository;
import com.backend.demo.Repository.CartRepository;
import com.backend.demo.Repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.jspecify.annotations.NonNull;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final CartItemRepository cartItemRepository;

    @Transactional
    public CartResponseDto addToCart(CartItemDto cartItemDto, Long userId) {
        if (cartItemDto.getQuantity() <= 0) {
            throw new IllegalArgumentException("Quantity must be greater than zero");
        }

        Cart existedCart = cartRepository.findByUserId(userId).orElseGet(() -> {
            Cart newCart = new Cart();
            newCart.setUserId(userId);
            newCart.setCreated_at(new Date());
            newCart.setUpdated_at(new Date());
            newCart.setCartItems(new ArrayList<>());
            newCart.setSubTotal(BigDecimal.ZERO);
            return newCart;
        });
        Cart savedCart = cartRepository.save(existedCart);

        Product product = productRepository.findById(cartItemDto.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        CartItem cartItem = cartItemRepository
                .findByProductIdAndCart(product.getId(), savedCart)
                .orElseGet(() -> {
                    CartItem newCartItem = new CartItem();
                    newCartItem.setProductId(product.getId());
                    newCartItem.setProductName(product.getProductName());
                    newCartItem.setCategory(product.getCategory());
                    newCartItem.setImageUrl(product.getImageUrl());
                    newCartItem.setAdded_at(new Date());
                    newCartItem.setCart(savedCart);
                    return newCartItem;
                });

        long updatedQuantity = (long) cartItem.getQuantity() + cartItemDto.getQuantity();
        if (updatedQuantity > product.getStock()) {
            throw new IllegalArgumentException("Requested quantity exceeds available stock");
        }

        cartItem.setProductName(product.getProductName());
        cartItem.setCategory(product.getCategory());
        cartItem.setImageUrl(product.getImageUrl());
        cartItem.setPrice(product.getPrice());
        cartItem.setQuantity((int) updatedQuantity);
        cartItem.setSubTotal(product.getPrice().multiply(BigDecimal.valueOf(updatedQuantity)));
        CartItem savedCartItem = cartItemRepository.save(cartItem);

        List<CartItem> cartItems = savedCart.getCartItems();
        if (cartItems.stream().noneMatch(item -> Objects.equals(item.getId(), savedCartItem.getId()))) {
            cartItems.add(savedCartItem);
        }
        savedCart.setUpdated_at(new Date());
        savedCart.setSubTotal(cartItems.stream()
                .map(CartItem::getSubTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add));

        return buildCartDto(savedCart);
    }


    public CartResponseDto getCart(Long userID) {
        Cart existingCart = cartRepository.findByUserId(userID)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));
        for(CartItem cartItem : existingCart.getCartItems()){
            System.out.println(cartItem.getSubTotal());
        }
        return buildCartDto(existingCart);
    }

    @Transactional
    public void clearCart(Long userId) {
        Cart existingCart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));
        if (existingCart.getCartItems() == null || existingCart.getCartItems().isEmpty()) {
            throw new ResourceNotFoundException("Cart is already empty");
        }
        existingCart.setSubTotal(BigDecimal.ZERO);
        existingCart.setUpdated_at(new Date());
        existingCart.getCartItems().clear();
    }

    @Transactional
    public void removeProductFromCart(Long userId, Long productId) {
        Cart existingCart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));
        if (existingCart.getCartItems() != null) {
            existingCart.getCartItems().removeIf(cartItem -> Objects.equals(cartItem.getProductId(), productId));
        }
        BigDecimal subTotal = BigDecimal.ZERO;
        assert existingCart.getCartItems() != null;
        for(CartItem cartItem:existingCart.getCartItems()){
            subTotal = subTotal.add(cartItem.getPrice());
        }
        existingCart.setSubTotal(subTotal);
    }

    @Transactional
    public void increaseQuantity(Long cartItemId , Long userId){
        Cart existingCart = cartRepository.findByUserId(userId).orElseThrow();
        CartItem existingCartItem = cartItemRepository.findByIdAndCart(cartItemId,existingCart).orElseThrow();
        int currentQuantity = existingCartItem.getQuantity();
        Product product = productRepository.findById(existingCartItem.getProductId()).orElseThrow();
        if(currentQuantity>=product.getStock()){
            throw new IllegalArgumentException("Quantity can't be increase");
        }
        existingCartItem.setQuantity(currentQuantity+1);
        existingCart.setSubTotal(product.getPrice().multiply(BigDecimal.valueOf(existingCartItem.getQuantity())));
        BigDecimal subTotal = BigDecimal.ZERO;
        for(CartItem cartItem : existingCart.getCartItems()){
            subTotal = subTotal.add(cartItem.getSubTotal());
        }
        existingCart.setSubTotal(subTotal);
    }

    @Transactional
    public void decreaseQuantity(Long cartItemId , Long userId){
        Cart existingCart = cartRepository.findByUserId(userId).orElseThrow();
        CartItem existingCartItem = cartItemRepository.findByIdAndCart(cartItemId,existingCart).orElseThrow();
        int currentQuantity = existingCartItem.getQuantity();
        if(currentQuantity<=1){
            throw new IllegalArgumentException("Quantity can't be decrease");
        }
        existingCartItem.setQuantity(currentQuantity-1);
        Product product = productRepository.findById(existingCartItem.getProductId()).orElseThrow();
        existingCart.setSubTotal(product.getPrice().multiply(BigDecimal.valueOf(existingCartItem.getQuantity())));
        BigDecimal subTotal = BigDecimal.ZERO;
        for(CartItem cartItem : existingCart.getCartItems()){
            subTotal = subTotal.add(cartItem.getSubTotal());
        }
        existingCart.setSubTotal(subTotal);
    }

    private CartResponseDto buildCartDto(Cart cart) {
        CartResponseDto cartResponseDto = new CartResponseDto();
        cartResponseDto.setId(cart.getId());
        List<CartItemResponseDto> cartItemsList = new ArrayList<>();

        if (cart.getCartItems() != null) {
            for (CartItem item : cart.getCartItems()) {
                CartItemResponseDto cartItemDto = createCartItemDto(item);
                cartItemsList.add(cartItemDto);
            }
        }
        cartResponseDto.setCartItems(cartItemsList);
        cartResponseDto.setUser_id(cart.getUserId());
        cartResponseDto.setSubTotal(cart.getSubTotal());
        cartResponseDto.setCreate_at(cart.getCreated_at());
        cartResponseDto.setUpdated_at(cart.getUpdated_at());
        return cartResponseDto;
    }
    private static @NonNull CartItemResponseDto createCartItemDto(CartItem item) {
        CartItemResponseDto dto = new CartItemResponseDto();
        dto.setId(item.getId());
        dto.setProductId(item.getProductId());
        dto.setProductName(item.getProductName());
        CategorySummaryDto category = new CategorySummaryDto();
        category.setId(item.getCategory().getId());
        category.setName(item.getCategory().getName());
        dto.setCategorySummary(category);
        dto.setPrice(item.getPrice());
        dto.setImageUrl(item.getImageUrl());
        dto.setQuantity(item.getQuantity());
        dto.setSubtotal(item.getSubTotal());
        dto.setCartId(item.getCart().getId());
        dto.setAdded_at(item.getAdded_at());
        return dto;
    }
}