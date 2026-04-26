package com.restaurant.repository;

import com.restaurant.entity.RestaurantTable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TableRepository extends JpaRepository<RestaurantTable, Long> {
    List<RestaurantTable> findByAvailableTrue();
    List<RestaurantTable> findByCapacityGreaterThanEqualAndAvailableTrue(Integer capacity);
}