package com.restaurant.service;

import com.restaurant.entity.RestaurantTable;
import com.restaurant.repository.TableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TableService {

    @Autowired
    private TableRepository tableRepository;

    // Get all available tables
    public List<RestaurantTable> getAvailableTables() {
        return tableRepository.findByAvailableTrue();
    }

    // Get tables by capacity
    public List<RestaurantTable> getTablesByCapacity(Integer capacity) {
        return tableRepository.findByCapacityGreaterThanEqualAndAvailableTrue(capacity);
    }

    // Get table by ID
    public RestaurantTable getTableById(Long id) {
        return tableRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Table not found"));
    }

    // Get all tables
    public List<RestaurantTable> getAllTables() {
        return tableRepository.findAll();
    }

    // Initialize default tables
    @Bean
    public CommandLineRunner initTables() {
        return args -> {
            if (tableRepository.count() == 0) {
                // Create some default tables
                RestaurantTable t1 = new RestaurantTable();
                t1.setTableNumber("T1");
                t1.setCapacity(2);
                t1.setAvailable(true);
                tableRepository.save(t1);

                RestaurantTable t2 = new RestaurantTable();
                t2.setTableNumber("T2");
                t2.setCapacity(4);
                t2.setAvailable(true);
                tableRepository.save(t2);

                RestaurantTable t3 = new RestaurantTable();
                t3.setTableNumber("T3");
                t3.setCapacity(4);
                t3.setAvailable(true);
                tableRepository.save(t3);

                RestaurantTable t4 = new RestaurantTable();
                t4.setTableNumber("T4");
                t4.setCapacity(6);
                t4.setAvailable(true);
                tableRepository.save(t4);

                RestaurantTable t5 = new RestaurantTable();
                t5.setTableNumber("T5");
                t5.setCapacity(8);
                t5.setAvailable(true);
                tableRepository.save(t5);

                RestaurantTable t6 = new RestaurantTable();
                t6.setTableNumber("T6");
                t6.setCapacity(10);
                t6.setAvailable(true);
                tableRepository.save(t6);

                System.out.println("Default tables initialized");
            }
        };
    }
}