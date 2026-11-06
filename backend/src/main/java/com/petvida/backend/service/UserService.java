package com.petvida.backend.service;

import com.petvida.backend.dto.RegisterDto;
import com.petvida.backend.model.User;
import com.petvida.backend.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@AllArgsConstructor
@Service
public class UserService {
    private final UserRepository userRepository;

    public User register(RegisterDto dto) {
        User newUser = new User();

        newUser.setCpf(dto.getCpf());
        newUser.setPhone(dto.getPhone());
        newUser.setName(dto.getName());
        newUser.setLastName(dto.getLastName());
        newUser.setEmail(dto.getEmail());
        newUser.setCep(dto.getCep());
        newUser.setRoad(dto.getRoad());
        newUser.setHouseNumber(dto.getHouseNumber());
        newUser.setComplement(dto.getComplement());
        newUser.setPasswordHash(dto.getPasswordHash());
        newUser.setCadunico(dto.getCadunico());

        newUser.setCreatedAt(LocalDateTime.now());
        newUser.setUpdatedAt(LocalDateTime.now());

        return userRepository.save(newUser);


    }
}
