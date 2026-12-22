package com.adrotech.sgh.auth.web.dto;

import com.adrotech.sgh.auth.domain.User;
import com.adrotech.sgh.auth.domain.enums.Role;

public record AuthResponse(
        String token, UserSession user) {
    public record UserSession(String username, String name, Role role) {
    }

    public static AuthResponse of(String token, User user) {
        return new AuthResponse(token, new UserSession(user.getUsername(), user.getName(), user.getRole()));
    }
}
