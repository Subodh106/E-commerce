package com.backend.demo.Dto.Auth;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class RegisterUserDto {
    @NotBlank(message="Username can't be empty")
    @Size(min = 3, max = 30, message = "Username must be between 3 and 30 characters")
    private String username;
    @NotBlank(message="Email can't be empty")
    @Email(message = "Email must be valid")
    private String email;
    @NotBlank(message="Password can't be empty")
    @Size(min = 8, max = 72, message = "Password must be between 8 and 72 characters")
    private String password;
}
