package com.restaurant.service;

import com.restaurant.dto.ReservationRequest;
import com.restaurant.dto.ReservationResponse;
import com.restaurant.entity.Reservation;
import com.restaurant.entity.RestaurantTable;
import com.restaurant.entity.User;
import com.restaurant.repository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReservationService {

    @Autowired
    private ReservationRepository reservationRepository;

    @Autowired
    private TableService tableService;

    @Autowired
    private UserService userService;

    // Create a new reservation
    public ReservationResponse createReservation(ReservationRequest request, String userEmail) {
        // Get user
        User user = userService.getUserByEmail(userEmail);

        // Get table
        RestaurantTable table = tableService.getTableById(request.getTableId());

        // Check if table capacity is enough
        if (table.getCapacity() < request.getNumberOfPeople()) {
            throw new RuntimeException("Table capacity is not enough for " + request.getNumberOfPeople() + " people");
        }

        // Check for double booking
        if (checkDoubleBooking(table, request.getReservationDate(), request.getReservationTime())) {
            throw new RuntimeException("Table is already booked for this date and time");
        }

        // Create reservation
        Reservation reservation = new Reservation();
        reservation.setUser(user);
        reservation.setRestaurantTable(table);
        reservation.setReservationDate(request.getReservationDate());
        reservation.setReservationTime(request.getReservationTime());
        reservation.setNumberOfPeople(request.getNumberOfPeople());
        reservation.setStatus("CONFIRMED");

        // Save reservation
        reservation = reservationRepository.save(reservation);

        return mapToResponse(reservation);
    }

    // Get user reservations
    public List<ReservationResponse> getUserReservations(String userEmail) {
        User user = userService.getUserByEmail(userEmail);
        List<Reservation> reservations = reservationRepository.findByUserId(user.getId());

        return reservations.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Cancel reservation
    public void cancelReservation(Long reservationId, String userEmail) {
        User user = userService.getUserByEmail(userEmail);

        Reservation reservation = reservationRepository.findById(reservationId)
                .orElseThrow(() -> new RuntimeException("Reservation not found"));

        // Check if reservation belongs to user
        if (!reservation.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You can only cancel your own reservations");
        }

        // Update status to cancelled
        reservation.setStatus("CANCELLED");
        reservationRepository.save(reservation);
    }

    // Check for double booking
    private boolean checkDoubleBooking(RestaurantTable table, LocalDate date, LocalTime time) {
        return reservationRepository.existsByRestaurantTableAndReservationDateAndReservationTimeAndStatus(
                table, date, time, "CONFIRMED");
    }

    // Map Reservation to ReservationResponse
    private ReservationResponse mapToResponse(Reservation reservation) {
        ReservationResponse response = new ReservationResponse();
        response.setId(reservation.getId());
        response.setUserName(reservation.getUser().getName());
        response.setUserEmail(reservation.getUser().getEmail());
        response.setTableId(reservation.getRestaurantTable().getId());
        response.setTableNumber(reservation.getRestaurantTable().getTableNumber());
        response.setTableCapacity(reservation.getRestaurantTable().getCapacity());
        response.setReservationDate(reservation.getReservationDate());
        response.setReservationTime(reservation.getReservationTime());
        response.setNumberOfPeople(reservation.getNumberOfPeople());
        response.setStatus(reservation.getStatus());
        return response;
    }
}