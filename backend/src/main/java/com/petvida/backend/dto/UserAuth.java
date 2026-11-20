package com.petvida.backend.dto;

import java.util.List;

public record UserAuth(Integer id, String email, List<String> role) {
}
