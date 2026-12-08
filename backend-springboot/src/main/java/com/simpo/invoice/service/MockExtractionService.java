
package com.simpo.invoice.service;

import com.simpo.invoice.entity.Invoice;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;

@Service
public class MockExtractionService {

    public Invoice extractInvoice(MultipartFile file)
            throws InterruptedException {

        // Simulate AI processing for 3 seconds
        Thread.sleep(3000);

        // Create mock extracted invoice details
        Invoice invoice = new Invoice();

        invoice.setVendorName("ABC Technologies Pvt Ltd");
        invoice.setAmount(12500.00);
        invoice.setInvoiceDate(LocalDate.now());

        // Confidence scores
        invoice.setVendorConfidence(0.96);
        invoice.setAmountConfidence(0.98);
        invoice.setDateConfidence(0.94);

        invoice.setFileName(file.getOriginalFilename());
        invoice.setStatus("PENDING_REVIEW");

        return invoice;
    }
}
