package com.petvida.backend.service;

import com.petvida.backend.dto.AppointmentDto;
import com.petvida.backend.dto.UserAuth;
import com.petvida.backend.model.Appointment;
import com.petvida.backend.model.Pet;
import com.petvida.backend.model.enums.Status;
import com.petvida.backend.repository.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@RequiredArgsConstructor
@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PetService petService;

    public Appointment createAppointment(UserAuth user, Appointment addAppointment) {
        if (addAppointment.getPet() == null || addAppointment.getPet().getId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Pet é obrigatório");
        }
        if (addAppointment.getScheduledAt() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Data e horário são obrigatórios");
        }
        Pet appointed = petService.findById(addAppointment.getPet().getId());
        if (!appointed.getUser().getId().equals(user.id())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Pet não pertence a este usuário");
        }
        if (Boolean.TRUE.equals(appointed.getCastrated())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Não é possível agendar: o pet já foi castrado");
        }
        if (appointmentRepository.findByPetId(appointed.getId()) != null) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Pet já possui um agendamento");
        }
        if (appointmentRepository.existsByScheduledAtAndStatusNot(addAppointment.getScheduledAt(), Status.Cancelado)) {

            throw new ResponseStatusException(HttpStatus.CONFLICT, "Horário já ocupado");
        }
        addAppointment.setPet(appointed);
        addAppointment.setStatus(Status.Agendado);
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
        Appointment appointment = appointmentRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Agendamento não encontrado"));
        Pet pet = petService.findById(appointment.getPet().getId());
        if (!pet.getUser().getId().equals(user.id())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Pet não pertence a este usuário");
        }
        appointmentRepository.deleteById(id);
    }

    public List<Appointment> listAppointmentsOfDay(LocalDate date) {
        return appointmentRepository.findAppointmentByDate(date);
    }

    public void deleteAppointmentAdmin(Integer id) {
        if (!appointmentRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Agendamento não encontrado");
        }
        appointmentRepository.deleteById(id);
    }

    public List<Appointment> listAppointmentsOfMonth(Integer year, Integer month) {
        if (month < 1 || month > 12) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mês inválido");
        }
        LocalDateTime start = LocalDate.of(year, month, 1).atStartOfDay();
        LocalDateTime end = start.plusMonths(1).minusSeconds(1);
        return appointmentRepository.findByScheduledAtBetween(start, end);
    }
}
