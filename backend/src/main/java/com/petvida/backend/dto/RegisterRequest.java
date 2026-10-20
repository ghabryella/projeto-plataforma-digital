package com.petvida.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(

        @NotBlank(message = "Informe o seu CPF.")
        @Pattern(regexp = "\\d{11}", message = "O CPF deve ter 11 dígitos, somente números.")
        String cpf,

        @NotBlank(message = "Informe o seu telefone.")
        @Pattern(regexp = "\\d{11}", message = "O telefone deve ter 11 dígitos, com DDD.")
        String phone,

        @NotBlank(message = "Informe o seu nome.")
        @Size(max = 100)
        String name,

        @NotBlank(message = "Informe o seu sobrenome.")
        @Size(max = 100)
        String lastName,

        @NotBlank(message = "Informe o seu e-mail.")
        @Size(max = 100, message = "O e-mail pode ter no máximo 100 caracteres.")
        @Pattern(regexp = "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$", message = "Informe um e-mail válido.")
        String email,

        @NotBlank(message = "Informe o seu CEP.")
        @Pattern(regexp = "\\d{8}", message = "O CEP deve ter 8 dígitos, somente números.")
        String cep,

        @NotBlank(message = "Informe o nome da rua.")
        @Size(max = 100)
        String road,

        @NotBlank(message = "Informe o número da residência.")
        @Size(max = 30)
        String houseNumber,

        @Size(max = 200)
        String complement,

        @NotBlank(message = "Informe a sua senha.")
        @Size(min = 8, message = "A senha deve ter no mínimo 8 caracteres.")
        String password,

        @NotBlank(message = "Informe o seu NIS/CadÚnico.")
        @Pattern(regexp = "\\d{11}", message = "O NIS/CadÚnico deve ter 11 dígitos, somente números.")
        String cadunico
) {
}
