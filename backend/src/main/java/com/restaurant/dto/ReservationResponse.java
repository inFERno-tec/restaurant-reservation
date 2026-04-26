package com.restaurant.dto;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class ReservationResponse {
    private Long id;
    private String userName;
    private String userEmail;
    private Long tableId;
    private String tableNumber;
    private Integer tableCapacity;
    private LocalDate reservationDate;
    private LocalTime reservationTime;
    private Integer numberOfPeople;
    private String status;
}