package com.petvida.backend.service;

import com.petvida.backend.dto.RegisterRequest;
import com.petvida.backend.model.User;
import com.petvida.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;


    public void register(RegisterRequest request) {
        if (userRepository.existsByCpf(request.cpf())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Já existe um cadastro com este CPF.");
        }
        if (userRepository.existsByEmail(request.email())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Já existe um cadastro com este E-mail.");
        }
        if (userRepository.existsByCadunico(request.cadunico())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Já existe um cadastro com este CadÚnico.");
        }
        if (userRepository.existsByPhone(request.phone())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Já existe um cadastro com este Telefone.");
        }
        User user = new User();

        user.setCpf(request.cpf());
        user.setPhone(request.phone());
        user.setName(request.name());
        user.setLastName(request.lastName());
        user.setEmail(request.email());
        user.setCep(request.cep());
        user.setRoad(request.road());
        user.setHouseNumber(request.houseNumber());
        user.setComplement(request.complement());
        user.setCadunico(request.cadunico());
    }
}
