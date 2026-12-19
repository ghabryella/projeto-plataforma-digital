package com.petvida.backend.repository;

import com.petvida.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer> {
    Optional<User> findByCpf(String cpf);
    boolean existsByCpf(String email);
    boolean existsByEmail(String email);
    boolean existsByPhone(String phone);
    boolean existsByCadunico(String cadunico);
    boolean existsByEmailAndIdNot(String email, Integer id);
    boolean existsByPhoneAndIdNot(String phone, Integer id);

}
