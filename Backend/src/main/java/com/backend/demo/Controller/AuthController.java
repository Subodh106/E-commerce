package com.backend.demo.Controller;
import com.backend.demo.Common.ApiResponse;
import com.backend.demo.Dto.Auth.*;
import com.backend.demo.Dto.User.UserResponseDto;
import com.backend.demo.Entities.Role;
import com.backend.demo.Service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;
    @Value("${app.auth-cookie-secure:false}")
    private boolean secureCookie;

    @PostMapping("/user/register")
    public ResponseEntity<ApiResponse<UserResponseDto>> registerUser(@Valid @RequestBody RegisterUserDto registerUserDto) {
        AuthResponseDto response = authService.registerUser(registerUserDto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .header(HttpHeaders.SET_COOKIE, createTokenCookie(response.getToken()).toString())
                .body(new ApiResponse<>("User Created Successfully", response.getUser()));
    }

    @PostMapping("/user/login")
    public ResponseEntity<ApiResponse<UserResponseDto>> login(@Valid @RequestBody LoginUserDto loginUserDto){
        AuthResponseDto response = authService.loginUser(loginUserDto, Role.USER);
        return  ResponseEntity.status(HttpStatus.OK)
                .header(HttpHeaders.SET_COOKIE, createTokenCookie(response.getToken()).toString())
                .body(new ApiResponse<>("User Login Successfully", response.getUser()));
    }

    @PostMapping("/admin/login")
    public ResponseEntity<ApiResponse<UserResponseDto>> loginAdmin(@Valid @RequestBody LoginUserDto loginUserDto) {
        AuthResponseDto response = authService.loginUser(loginUserDto, Role.ADMIN);
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, createTokenCookie(response.getToken()).toString())
                .body(new ApiResponse<>("Admin Login Successfully", response.getUser()));
    }

    @PostMapping("/user/logout")
    public ResponseEntity<ApiResponse<Void>> logout(){
        ResponseCookie expiredCookie = createTokenCookie("").mutate().maxAge(Duration.ZERO).build();
        ApiResponse<Void> logoutUserResponse = new ApiResponse<>("User logout successfully",null);
        return ResponseEntity.status(HttpStatus.OK)
                .header(HttpHeaders.SET_COOKIE, expiredCookie.toString())
                .body(logoutUserResponse);
    }

    private ResponseCookie createTokenCookie(String token) {
        return ResponseCookie.from("token", token)
                .secure(secureCookie)
                .sameSite("Strict")
                .maxAge(Duration.ofDays(1))
                .path("/")
                .httpOnly(true)
                .build();
    }
}
