package com.backend.demo.Dto.Auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class LoginUserDto {
    @NotBlank(message="Email can't be empty")
    @Email(message = "Email must be valid")
    private String email;
    @NotBlank(message="Password can't be empty")
    private String password;
}
