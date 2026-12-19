package com.petvida.backend.repository;

import com.petvida.backend.model.Appointment;
import com.petvida.backend.model.enums.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Integer> {

    Appointment findByPetId(Integer petId);

    @Query(
            value = "SELECT * FROM appointments WHERE DATE(scheduled_at) = :scheduledAt",
            nativeQuery = true
    )
    List<Appointment> findAppointmentByDate(
            @Param("scheduledAt") LocalDate scheduledAt
    );

    boolean existsByScheduledAtAndStatusNot(LocalDateTime scheduledAt, Status status);

    List<Appointment> findByScheduledAtBetween(LocalDateTime start, LocalDateTime end);

}
