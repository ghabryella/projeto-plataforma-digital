package com.petvida.backend.controller;

import com.petvida.backend.dto.AppointmentDto;
import com.petvida.backend.dto.UserAuth;
import com.petvida.backend.model.Appointment;
import com.petvida.backend.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/appointments")

public class AppointmentController {

    private final AppointmentService appointmentService;

    //criar agendamento
    @PostMapping
    ResponseEntity<Appointment> createAppointment(@AuthenticationPrincipal UserAuth user, @RequestBody Appointment newAppointment) {
        Appointment appointmentCreated = appointmentService.createAppointment(user, newAppointment);
        return ResponseEntity.ok(appointmentCreated);
    }


    @GetMapping("/my")
    List<Appointment> listMyAppointments(@AuthenticationPrincipal UserAuth user) {
        return appointmentService.listMyAppointments(user.id());
    }

    //para filtrar os que nao sao meus e os horarios ocupados
    @GetMapping
    List<AppointmentDto> listFilledAppointments(@RequestParam("date") LocalDate date) {
        return appointmentService.listFilledAppointments(date);
    }

    @DeleteMapping("/{id}")
    void deleteAppointment(@AuthenticationPrincipal UserAuth user, @PathVariable Integer id) {
        appointmentService.deleteAppoitment(user, id);
    }

}
