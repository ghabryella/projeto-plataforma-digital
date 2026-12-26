package com.petvida.backend.controller;

import com.petvida.backend.model.Appointment;
import com.petvida.backend.model.Pet;
import com.petvida.backend.service.AppointmentService;
import com.petvida.backend.service.PetService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/admin")
public class AdminController {

    private final AppointmentService appointmentService;
    private final PetService petService;

    @GetMapping("/appointments")
    List<Appointment> listAppointmentsOfDay(@RequestParam("date") LocalDate date) {
        return appointmentService.listAppointmentsOfDay(date);
    }

    @GetMapping("/appointments/month")
    List<Appointment> listAppointmentsOfMonth(@RequestParam("year") Integer year, @RequestParam("month") Integer month) {
        return appointmentService.listAppointmentsOfMonth(year, month);
    }

    @DeleteMapping("/appointments/{id}")
    void deleteAppointment(@PathVariable Integer id) {
        appointmentService.deleteAppointmentAdmin(id);
    }

    @GetMapping("/pets")
    List<Pet> listAllPets() {
        return petService.getAllPets();
    }

    @PutMapping("/pets/{id}")
    Pet upgradePet(@RequestBody Pet pet, @PathVariable Integer id) {
        return petService.upgradePetAdmin(pet, id);
    }

}
