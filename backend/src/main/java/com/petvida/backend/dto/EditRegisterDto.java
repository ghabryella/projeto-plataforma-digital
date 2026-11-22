package com.petvida.backend.dto;

import lombok.Data;

@Data
public class EditRegisterDto {

    private String phone;
    private String email;
    private String cep;
    private String road;
    private String houseNumber;
    private String complement;
    private String passwordHash;
}
