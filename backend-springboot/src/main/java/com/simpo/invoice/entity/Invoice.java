
package com.simpo.invoice.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "invoices")
public class Invoice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String vendorName;
    private Double amount;
    private LocalDate invoiceDate;

    private Double vendorConfidence;
    private Double amountConfidence;
    private Double dateConfidence;

    private String status;
    private String fileName;

    public Invoice() {}

    public Long getId() { return id; }

    public String getVendorName() { return vendorName; }
    public void setVendorName(String vendorName) { this.vendorName = vendorName; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public LocalDate getInvoiceDate() { return invoiceDate; }
    public void setInvoiceDate(LocalDate invoiceDate) { this.invoiceDate = invoiceDate; }

    public Double getVendorConfidence() { return vendorConfidence; }
    public void setVendorConfidence(Double vendorConfidence) { this.vendorConfidence = vendorConfidence; }

    public Double getAmountConfidence() { return amountConfidence; }
    public void setAmountConfidence(Double amountConfidence) { this.amountConfidence = amountConfidence; }

    public Double getDateConfidence() { return dateConfidence; }
    public void setDateConfidence(Double dateConfidence) { this.dateConfidence = dateConfidence; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }
}
