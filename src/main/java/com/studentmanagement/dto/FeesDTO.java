package com.studentmanagement.dto;

import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FeesDTO {
    private Long id;
    private String semester;
    private Double amount;
    private LocalDate dueDate;
    private LocalDate paidDate;
    private String status; // paid, pending, overdue, upcoming

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class FeesStatusDTO {
        private String overallStatus;
        private Double totalPaid;
        private Double totalPending;
        private Double totalAmount;
        private List<FeesDTO> feeRecords;
        
        // Manual getters/setters for Java 24 compatibility (Lombok not generating them)
        public String getOverallStatus() { return overallStatus; }
        public void setOverallStatus(String overallStatus) { this.overallStatus = overallStatus; }
        public Double getTotalPaid() { return totalPaid; }
        public void setTotalPaid(Double totalPaid) { this.totalPaid = totalPaid; }
        public Double getTotalPending() { return totalPending; }
        public void setTotalPending(Double totalPending) { this.totalPending = totalPending; }
        public Double getTotalAmount() { return totalAmount; }
        public void setTotalAmount(Double totalAmount) { this.totalAmount = totalAmount; }
        public List<FeesDTO> getFeeRecords() { return feeRecords; }
        public void setFeeRecords(List<FeesDTO> feeRecords) { this.feeRecords = feeRecords; }
    }
}

