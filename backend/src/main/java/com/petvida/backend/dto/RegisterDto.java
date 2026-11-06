package com.petvida.backend.dto;

import lombok.Data;

@Data
public class RegisterDto {

    private String cpf;
    private String phone;
    private String name;
    private String lastName;
    private String email;
    private String cep;
    private String road;
    private String houseNumber;
    private String complement;
    private String passwordHash;
    private String cadunico;
}
