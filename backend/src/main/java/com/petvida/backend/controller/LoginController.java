package com.petvida.backend.controller;

import com.petvida.backend.dto.RegisterDto;
import com.petvida.backend.model.User;
import com.petvida.backend.service.UserService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@AllArgsConstructor
@RestController
@RequestMapping("/login")
public class LoginController {
    private final UserService userService;

    @PostMapping("/register")
    User registerUser(@RequestBody RegisterDto dto) {
        return userService.register(dto);
    }



}
