package com.petvida.backend.repository;

import com.petvida.backend.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Integer> {

    Appointment findByPetId(Integer petId);

    @Query(
            value = "SELECT * FROM appointments WHERE scheduled_at = :scheduledAt",
            nativeQuery = true
    )
    List<Appointment> findAppointmentByDate(
            @Param("scheduledAt") LocalDate scheduledAt
    );

}
