package com.petvida.backend.service;

import com.petvida.backend.model.Appointment;
import com.petvida.backend.model.Pet;
import com.petvida.backend.repository.AppointmentRepository;
import com.petvida.backend.repository.PetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@RequiredArgsConstructor
@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PetRepository petRepository;

    public Appointment createAppointment(Appointment addAppointment) {
        addAppointment.setCreatedAt(LocalDateTime.now());
        addAppointment.setUpdatedAt(LocalDateTime.now());
        Appointment appointment = appointmentRepository.save(addAppointment);
        return appointment;
    }

    public List<Appointment> listMyAppointments(Integer userId) {
        List<Pet> myPets = petRepository.findPetByUserId(userId);
        List<Appointment> myAppointments = myPets.stream().map(pet -> appointmentRepository.findByPetId(pet.getId())).toList();
        return myAppointments;
    }

    public List<Appointment> listFilledAppointments(LocalDate date) {
        return appointmentRepository.findAppointmentByDate(date);
    }

    public void deleteAppoitment(Integer id) {
        appointmentRepository.deleteById(id);
    }
}
