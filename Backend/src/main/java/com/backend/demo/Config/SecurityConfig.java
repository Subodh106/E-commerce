package com.backend.demo.Config;

import com.backend.demo.Security.JwtAuthFilter;
import lombok.AllArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfigurationSource;

@AllArgsConstructor
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity , CorsConfigurationSource corsConfigurationSource){
        httpSecurity
                    .cors(httpSecurityCorsConfigurer -> httpSecurityCorsConfigurer.configurationSource(corsConfigurationSource))
                    .csrf(AbstractHttpConfigurer::disable)
                    .authorizeHttpRequests(auth-> auth.requestMatchers(HttpMethod.POST,
                                    "/api/v1/auth/user/register",
                                    "/api/v1/auth/user/login",
                                    "/api/v1/auth/admin/login").permitAll()
                            .requestMatchers("/api/v1/auth/user/logout", "/api/v1/me").authenticated()
                            .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                            .requestMatchers(HttpMethod.GET, "/api/v1/home").permitAll()
                            .requestMatchers(HttpMethod.GET ,"/api/v1/products","/api/v1/products/**").permitAll()
                            .requestMatchers(HttpMethod.POST, "/api/v1/products", "/api/v1/products/**").hasRole("ADMIN")
                            .requestMatchers(HttpMethod.PUT, "/api/v1/products", "/api/v1/products/**").hasRole("ADMIN")
                            .requestMatchers(HttpMethod.PATCH, "/api/v1/products", "/api/v1/products/**").hasRole("ADMIN")
                            .requestMatchers(HttpMethod.DELETE, "/api/v1/products", "/api/v1/products/**").hasRole("ADMIN")
                            .requestMatchers(HttpMethod.POST, "/api/v1/category", "/api/v1/category/**").hasRole("ADMIN")
                            .requestMatchers(HttpMethod.PUT, "/api/v1/category", "/api/v1/category/**").hasRole("ADMIN")
                            .requestMatchers(HttpMethod.PATCH, "/api/v1/category", "/api/v1/category/**").hasRole("ADMIN")
                            .requestMatchers(HttpMethod.DELETE, "/api/v1/category", "/api/v1/category/**").hasRole("ADMIN")
                            .requestMatchers("/api/v1/category/**").authenticated()
                            .anyRequest().authenticated()
                        );
        httpSecurity.sessionManagement(session->session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));
        httpSecurity.addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
        return httpSecurity.build();
    }

    @Bean
    PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }

    @Bean
    AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration){
        return authenticationConfiguration.getAuthenticationManager();
    }
}
