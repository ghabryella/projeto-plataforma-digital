package com.petvida.backend.service;

import com.petvida.backend.dto.AppointmentDto;
import com.petvida.backend.dto.UserAuth;
import com.petvida.backend.model.Appointment;
import com.petvida.backend.model.Pet;
import com.petvida.backend.repository.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@RequiredArgsConstructor
@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PetService petService;

    public Appointment createAppointment(UserAuth user, Appointment addAppointment) {
        Pet appointed = petService.findById(addAppointment.getPet().getId());
        if (appointed.getUser().getId() != user.id()) {
            throw new RuntimeException("Pet não pertence a este usuário");
        }
        addAppointment.setCreatedAt(LocalDateTime.now());
        addAppointment.setUpdatedAt(LocalDateTime.now());
        Appointment appointment = appointmentRepository.save(addAppointment);
        return appointment;
    }

    public List<Appointment> listMyAppointments(Integer userId) {
        List<Pet> myPets = petService.findPetByUserId(userId);
        List<Appointment> myAppointments = myPets.stream().map(pet -> appointmentRepository.findByPetId(pet.getId())).toList();
        return myAppointments;
    }

    public List<AppointmentDto> listFilledAppointments(LocalDate date) {
        return appointmentRepository.findAppointmentByDate(date).stream().map(a -> new AppointmentDto(a.getScheduledAt())).toList();
    }

    public void deleteAppoitment(UserAuth user, Integer id) {
        Appointment appointment = appointmentRepository.findById(id).orElseThrow(() -> new RuntimeException("Agendamento não encontrado"));
        Pet pet = petService.findById(appointment.getPet().getId());
        if (pet.getUser().getId() != user.id()) {
            throw new RuntimeException("Pet não pertence a este usuário");
        }
        appointmentRepository.deleteById(id);
    }
}
