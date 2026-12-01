package com.backend.demo.Security;

import com.backend.demo.Entities.User;
import com.backend.demo.Repository.UserRepository;
import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.jspecify.annotations.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;


@Component
public class JwtAuthFilter extends OncePerRequestFilter {
    private final JwtService jwtService;
    private final UserRepository userRepository;

    public JwtAuthFilter(JwtService jwtService, UserRepository userRepository) {
        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain)
            throws ServletException, IOException {

        final Cookie[] cookies = request.getCookies();

        String jwts = null;

        if (cookies==null || cookies.length==0) {
            filterChain.doFilter(request, response);
            return;
        }


        for(Cookie cookie : cookies){
            if("token".equals(cookie.getName())) {
                jwts = cookie.getValue();
                break;
            }
        }
        if(jwts == null){
            filterChain.doFilter(request,response);
            return;
        }
        try {
            Claims claims = jwtService.extractAllClaims(jwts);
            Long userID = Long.valueOf(claims.getSubject());
            if (SecurityContextHolder.getContext().getAuthentication() == null
            ) {
                if (jwtService.isTokenValid(jwts)) {
                    User user = userRepository.findById(userID).orElse(null);
                    if (user == null) {
                        response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "User not found");
                        return;
                    }
                    CustomUserPrincipal principal = new CustomUserPrincipal(userID, user.getRole());
                    Authentication auth = new UsernamePasswordAuthenticationToken(
                            principal, null, principal.getAuthorities());
                    SecurityContextHolder.getContext().setAuthentication(auth);
                }
            }

        } catch (Exception ex) {
            SecurityContextHolder.clearContext();
            response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "jwt authorization failed: ");
            return;
        }

        filterChain.doFilter(request, response);
    }


}
