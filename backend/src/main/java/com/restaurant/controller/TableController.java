package com.restaurant.controller;

import com.restaurant.entity.RestaurantTable;
import com.restaurant.service.TableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tables")
@CrossOrigin(origins = "*")
public class TableController {

    @Autowired
    private TableService tableService;

    // Get all available tables
    @GetMapping("/available")
    public ResponseEntity<List<RestaurantTable>> getAvailableTables() {
        List<RestaurantTable> tables = tableService.getAvailableTables();
        return ResponseEntity.ok(tables);
    }

    // Get tables by capacity
    @GetMapping("/available/by-capacity")
    public ResponseEntity<List<RestaurantTable>> getTablesByCapacity(@RequestParam Integer capacity) {
        List<RestaurantTable> tables = tableService.getTablesByCapacity(capacity);
        return ResponseEntity.ok(tables);
    }

    // Get all tables
    @GetMapping
    public ResponseEntity<List<RestaurantTable>> getAllTables() {
        List<RestaurantTable> tables = tableService.getAllTables();
        return ResponseEntity.ok(tables);
    }

    // Get table by ID
    @GetMapping("/{id}")
    public ResponseEntity<RestaurantTable> getTableById(@PathVariable Long id) {
        try {
            RestaurantTable table = tableService.getTableById(id);
            return ResponseEntity.ok(table);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}