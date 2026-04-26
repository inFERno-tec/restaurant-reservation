package com.restaurant.repository;

import com.restaurant.entity.Reservation;
import com.restaurant.entity.RestaurantTable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {
    List<Reservation> findByUserId(Long userId);

    Optional<Reservation> findByRestaurantTableAndReservationDateAndReservationTime(
            RestaurantTable table, LocalDate date, LocalTime time);

    boolean existsByRestaurantTableAndReservationDateAndReservationTimeAndStatus(
            RestaurantTable table, LocalDate date, LocalTime time, String status);
}