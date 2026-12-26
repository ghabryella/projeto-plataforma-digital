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
        if (req.getCpf() == null || req.getCpf().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "CPF é obrigatório");
        }
        if (req.getCpf().length() != 11) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "CPF deve ter 11 números");
        }
        if (req.getPhone() == null || req.getPhone().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Telefone é obrigatório");
        }
        if (req.getPhone().length() > 11) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Telefone deve ter no máximo 11 números");
        }
        if (req.getName() == null || req.getName().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nome é obrigatório");
        }
        if (req.getName().length() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nome deve ter no máximo 100 caracteres");
        }
        if (req.getLastName() == null || req.getLastName().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Sobrenome é obrigatório");
        }
        if (req.getLastName().length() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Sobrenome deve ter no máximo 100 caracteres");
        }
        if (req.getEmail() == null || req.getEmail().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "E-mail é obrigatório");
        }
        if (req.getEmail().length() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "E-mail deve ter no máximo 100 caracteres");
        }
        if (req.getCep() == null || req.getCep().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "CEP é obrigatório");
        }
        if (req.getCep().length() > 8) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "CEP deve ter 8 números");
        }
        if (req.getRoad() == null || req.getRoad().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Rua é obrigatória");
        }
        if (req.getRoad().length() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Rua deve ter no máximo 100 caracteres");
        }
        if (req.getHouseNumber() == null || req.getHouseNumber().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Número é obrigatório");
        }
        if (req.getHouseNumber().length() > 30) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Número deve ter no máximo 30 caracteres");
        }
        if (req.getComplement() != null && req.getComplement().length() > 200) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Complemento deve ter no máximo 200 caracteres");
        }
        if (req.getPasswordHash() == null || req.getPasswordHash().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Senha é obrigatória");
        }
        if (req.getCadunico() == null || req.getCadunico().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "NIS / CadÚnico é obrigatório");
        }
        if (req.getCadunico().length() > 11) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "NIS / CadÚnico deve ter no máximo 11 números");
        }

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
        if (userUpdate.getPhone() == null || userUpdate.getPhone().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Telefone é obrigatório");
        }
        if (userUpdate.getPhone().length() > 11) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Telefone deve ter no máximo 11 números");
        }
        if (userUpdate.getEmail() == null || userUpdate.getEmail().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "E-mail é obrigatório");
        }
        if (userUpdate.getEmail().length() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "E-mail deve ter no máximo 100 caracteres");
        }
        if (userUpdate.getCep() == null || userUpdate.getCep().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "CEP é obrigatório");
        }
        if (userUpdate.getCep().length() > 8) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "CEP deve ter 8 números");
        }
        if (userUpdate.getRoad() == null || userUpdate.getRoad().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Rua é obrigatória");
        }
        if (userUpdate.getRoad().length() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Rua deve ter no máximo 100 caracteres");
        }
        if (userUpdate.getHouseNumber() == null || userUpdate.getHouseNumber().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Número é obrigatório");
        }
        if (userUpdate.getHouseNumber().length() > 30) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Número deve ter no máximo 30 caracteres");
        }
        if (userUpdate.getComplement() != null && userUpdate.getComplement().length() > 200) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Complemento deve ter no máximo 200 caracteres");
        }
        if (userService.existsByEmailAndIdNot(userUpdate.getEmail(), user.id())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "E-mail já cadastrado em outra conta");
        }
        if (userService.existsByPhoneAndIdNot(userUpdate.getPhone(), user.id())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Telefone já cadastrado em outra conta");
        }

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
        if (loginDto.getCpf() == null || loginDto.getCpf().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "CPF é obrigatório");
        }
        if (loginDto.getPassword() == null || loginDto.getPassword().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Senha é obrigatória");
        }
        loginDto.setPassword(encoder.encode(loginDto.getPassword()));
        userService.recovery(loginDto);
    }
}