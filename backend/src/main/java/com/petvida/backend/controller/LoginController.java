package com.petvida.backend.controller;

import com.petvida.backend.auth.JwtService;
import com.petvida.backend.dto.LoginDto;
import com.petvida.backend.dto.RegisterDto;
import com.petvida.backend.dto.TokenDto;
import com.petvida.backend.model.User;
import com.petvida.backend.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RequiredArgsConstructor
@RestController
public class LoginController {

    private final UserService userService;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;


    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public void register(@Valid @RequestBody RegisterDto req) {
        if (userService.existsByCpf(req.getCpf())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "CPF já cadastrado");
        }
        req.setPasswordHash(encoder.encode(req.getPasswordHash()));
        userService.register(req);
    }

    @PostMapping("/login")
    public TokenDto login(@Valid @RequestBody LoginDto req) {
        User user = userService.findByCpf(req.cpf())
                .filter(u -> encoder.matches(req.password(), u.getPasswordHash()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "CPF ou senha inválidos"));
        return new TokenDto(jwtService.generate(user));
    }
}