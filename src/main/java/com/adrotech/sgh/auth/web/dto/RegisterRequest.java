package com.adrotech.sgh.auth.web.dto;

import com.adrotech.sgh.auth.domain.enums.Role;

public record RegisterRequest(String name, String username, String email, String password, Role role) {
}
