
import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { DecimalPipe, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface Invoice {
  id: string;
  backendId: number;
  vendor: string;
  amount: number;
  date: string;
  status: 'PENDING_REVIEW' | 'APPROVED';
}

interface BackendInvoice {
  id: number;
  vendorName: string;
  amount: number;
  invoiceDate: string | number[];
  status: 'PENDING_REVIEW' | 'APPROVED';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DecimalPipe, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  private apiUrl = 'http://localhost:8080/api/invoices';

  activePage = 'Dashboard';

  invoices: Invoice[] = [];

  selectedFile: File | null = null;

  selectedInvoice: Invoice | null = null;

editVendor = '';
editAmount = 0;
editDate = '';

  message = '';

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.loadInvoices();
    }
  }

  loadInvoices(): void {
    this.http.get<BackendInvoice[]>(this.apiUrl).subscribe({
      next: (data) => {
this.invoices = data.map(item => ({
  id: `INV-${String(item.id).padStart(3, '0')}`,
  backendId: item.id,
  vendor: item.vendorName,
  amount: item.amount,
  date: this.formatDate(item.invoiceDate),
  status: item.status
}));
      },
      error: (error) => {
        console.error('Unable to load invoices:', error);
        this.message = 'Could not load invoices. Check the backend.';
      }
    });
  }

  private formatDate(value: string | number[]): string {
    let date: Date;

    if (Array.isArray(value)) {
      date = new Date(value[0], value[1] - 1, value[2]);
    } else {
      date = new Date(value + 'T00:00:00');
    }

    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(date);
  }

  get pendingCount(): number {
    return this.invoices.filter(
      invoice => invoice.status === 'PENDING_REVIEW'
    ).length;
  }

  get approvedCount(): number {
    return this.invoices.filter(
      invoice => invoice.status === 'APPROVED'
    ).length;
  }

  get totalAmount(): number {
    return this.invoices.reduce(
      (total, invoice) => total + invoice.amount, 0
    );
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    const allowed = [
      'application/pdf',
      'image/png',
      'image/jpeg'
    ];

    if (!allowed.includes(file.type)) {
      this.message = 'Please upload PDF, PNG or JPG.';
      this.selectedFile = null;
      return;
    }

    this.selectedFile = file;
    this.message = `Selected: ${file.name}`;
  }

  uploadInvoice(): void {
    if (!this.selectedFile) {
      this.message = 'Please select an invoice first.';
      return;
    }

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    this.message = 'Processing invoice. Please wait...';

    this.http.post<BackendInvoice>(
      `${this.apiUrl}/upload`,
      formData
    ).subscribe({
      next: () => {
        this.selectedFile = null;
        this.message = 'Invoice uploaded successfully!';
        this.loadInvoices();
      },
      error: (error) => {
        console.error('Upload failed:', error);
        this.message = 'Invoice upload failed. Please try again.';
      }
    });
  }
selectInvoice(invoice: Invoice): void {
  this.selectedInvoice = invoice;
  this.editVendor = invoice.vendor;
  this.editAmount = invoice.amount;
  this.editDate = invoice.date;
  this.activePage = 'Review Invoice';
}

approveInvoice(): void {
  if (!this.selectedInvoice) return;

  const updatedInvoice = {
    vendorName: this.editVendor,
    amount: this.editAmount,
    invoiceDate: this.toDateString(this.editDate),
    status: 'APPROVED'
  };

  this.http.put(
    `${this.apiUrl}/${this.selectedInvoice.backendId}/approve`,
    updatedInvoice
  ).subscribe({
    next: () => {
      this.message = 'Invoice approved successfully!';
      this.selectedInvoice = null;
      this.activePage = 'Dashboard';
      this.loadInvoices();
    },
    error: (error) => {
      console.error('Approval failed:', error);
      this.message = 'Could not approve invoice.';
    }
  });
}

private toDateString(value: string): string {
  const parts = value.split(' ');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const day = Number(parts[0]);
  const month = months.indexOf(parts[1]) + 1;
  const year = Number(parts[2]);

  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

  setPage(page: string): void {
    this.activePage = page;
  }
}
