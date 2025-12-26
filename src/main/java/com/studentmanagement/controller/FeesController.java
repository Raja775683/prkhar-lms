package com.studentmanagement.controller;

import com.studentmanagement.dto.FeesDTO;
import com.studentmanagement.service.FeesService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fees")
public class FeesController {

    private final FeesService feesService;
    
    public FeesController(FeesService feesService) {
        this.feesService = feesService;
    }

    @GetMapping
    public ResponseEntity<List<FeesDTO>> getFees() {
        return ResponseEntity.ok(feesService.getFees());
    }

    @GetMapping("/status")
    public ResponseEntity<FeesDTO.FeesStatusDTO> getFeesStatus() {
        return ResponseEntity.ok(feesService.getFeesStatus());
    }
}

