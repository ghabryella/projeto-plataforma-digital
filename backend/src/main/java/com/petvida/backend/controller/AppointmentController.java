package com.petvida.backend.controller;

import com.petvida.backend.model.Appointment;
import com.petvida.backend.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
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
    ResponseEntity<Appointment> createAppointment(@RequestBody Appointment newAppointment) {
        Appointment appointmentCreated = appointmentService.createAppointment(newAppointment);
        return ResponseEntity.ok(appointmentCreated);
    }


    @GetMapping("/my")
    List<Appointment> listMyAppointments() {
        Integer userId = 1;
        return appointmentService.listMyAppointments(userId);
    }

    //para filtrar os que nao sao meus e os horarios ocupados
    @GetMapping
    List<Appointment> listFilledAppointments(@RequestParam("date") LocalDate date) {
        return appointmentService.listFilledAppointments(date);
    }

    @DeleteMapping
    void deleteAppointment (@PathVariable Integer id) {
        appointmentService.deleteAppoitment(id);
    }

}
