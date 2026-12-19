package com.petvida.backend.service;

import com.petvida.backend.dto.EditRegisterDto;
import com.petvida.backend.dto.LoginDto;
import com.petvida.backend.dto.RegisterDto;
import com.petvida.backend.dto.UserAuth;
import com.petvida.backend.model.User;
import com.petvida.backend.repository.UserRepository;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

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

    public boolean existsByCpf(String cpf) {
        return userRepository.existsByCpf(cpf);
    }

    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    public boolean existsByPhone(String phone) {
        return userRepository.existsByPhone(phone);
    }

    public boolean existsByCadunico(String cadunico) {
        return userRepository.existsByCadunico(cadunico);
    }

    public boolean existsByEmailAndIdNot(String email, Integer id) {
        return userRepository.existsByEmailAndIdNot(email, id);
    }

    public boolean existsByPhoneAndIdNot(String phone, Integer id) {
        return userRepository.existsByPhoneAndIdNot(phone, id);
    }

    public Optional<User> findByCpf(@NotBlank String cpf) {
        return userRepository.findByCpf(cpf);
    }

    public User findById(Integer id) {
        return userRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuário não encontrado"));
    }

    //
    public EditRegisterDto editUser(UserAuth user, EditRegisterDto newData) {
        User actualData = findById(user.id());
        actualData.setPhone(newData.getPhone());
        actualData.setEmail(newData.getEmail());
        actualData.setCep(newData.getCep());
        actualData.setRoad(newData.getRoad());
        actualData.setHouseNumber(newData.getHouseNumber());
        actualData.setComplement(newData.getComplement());
        actualData.setEmail(newData.getEmail());
        if (newData.getPasswordHash() != null) {
            actualData.setPasswordHash(newData.getPasswordHash());
        }

        userRepository.save(actualData);
        return newData;
    }

    public User dataUser(UserAuth user) {
        User data = findById(user.id());
        data.setPasswordHash(null);
        return data;
    }

    public void recovery(LoginDto loginDto) {
        User user = findByCpf(loginDto.getCpf()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "CPF não cadastrado"));
        user.setPasswordHash(loginDto.getPassword());
        userRepository.save(user);
    }
}
