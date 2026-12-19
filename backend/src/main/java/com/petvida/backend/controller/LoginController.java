package com.petvida.backend.controller;

import com.petvida.backend.auth.JwtService;
import com.petvida.backend.dto.*;
import com.petvida.backend.model.User;
import com.petvida.backend.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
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
        if (userService.existsByEmail(req.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "E-mail já cadastrado");
        }
        if (userService.existsByPhone(req.getPhone())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Telefone já cadastrado");
        }
        if (userService.existsByCadunico(req.getCadunico())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "NIS / CadÚnico já cadastrado");
        }
        req.setPasswordHash(encoder.encode(req.getPasswordHash()));
        userService.register(req);
    }

    @PostMapping("/login")
    public TokenDto login(@Valid @RequestBody LoginDto req) {
        User user = userService.findByCpf(req.getCpf())
                .filter(u -> encoder.matches(req.getPassword(), u.getPasswordHash()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "CPF ou senha inválidos"));
        return new TokenDto(jwtService.generate(user));
    }

    @PutMapping("/user/edit")
    public EditRegisterDto editUser(@AuthenticationPrincipal UserAuth user, @RequestBody EditRegisterDto userUpdate) {
        if (userUpdate.getPasswordHash() != null) {
            userUpdate.setPasswordHash(encoder.encode(userUpdate.getPasswordHash()));
        }

        return userService.editUser(user, userUpdate);
    }

    @GetMapping("/user")
    public User dataUser(@AuthenticationPrincipal UserAuth user) {
        return userService.dataUser(user);
    }

    @PutMapping("/user/recovery")
    public void recovery(@RequestBody LoginDto loginDto) {
        loginDto.setPassword(encoder.encode(loginDto.getPassword()));
        userService.recovery(loginDto);
    }
}