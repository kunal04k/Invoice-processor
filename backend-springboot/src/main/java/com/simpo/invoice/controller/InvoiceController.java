
package com.simpo.invoice.controller;

import com.simpo.invoice.entity.Invoice;
import com.simpo.invoice.service.InvoiceService;
import com.simpo.invoice.service.MockExtractionService;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/invoices")
@CrossOrigin(origins = "http://localhost:4200")
public class InvoiceController {

    private final InvoiceService invoiceService;
    private final MockExtractionService mockExtractionService;

    public InvoiceController(
            InvoiceService invoiceService,
            MockExtractionService mockExtractionService) {
        this.invoiceService = invoiceService;
        this.mockExtractionService = mockExtractionService;
    }

    @GetMapping
    public List<Invoice> getAllInvoices() {
        return invoiceService.getAllInvoices();
    }

    @GetMapping("/{id}")
    public Invoice getInvoiceById(@PathVariable Long id) {
        return invoiceService.getInvoiceById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found"));
    }

    @PostMapping("/upload")
    public Invoice uploadInvoice(@RequestParam("file") MultipartFile file)
            throws InterruptedException {

        Invoice invoice = mockExtractionService.extractInvoice(file);
        return invoiceService.saveInvoice(invoice);
    }

@PutMapping("/{id}/approve")
public Invoice approveInvoice(
        @PathVariable Long id,
        @RequestBody Invoice updatedInvoice) {

    Invoice existingInvoice = invoiceService.getInvoiceById(id)
            .orElseThrow(() -> new RuntimeException("Invoice not found"));

    existingInvoice.setVendorName(updatedInvoice.getVendorName());
    existingInvoice.setAmount(updatedInvoice.getAmount());
    existingInvoice.setInvoiceDate(updatedInvoice.getInvoiceDate());
    existingInvoice.setStatus("APPROVED");

    return invoiceService.saveInvoice(existingInvoice);
}

}
