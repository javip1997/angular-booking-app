import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ticket-list.html',
  styleUrls: ['./ticket-list.css']
})
export class TicketListComponent implements OnInit {
  tickets: any[] = [];
  loading = true;
  message = '';

  constructor(private ticketService: TicketService) {}

  ngOnInit() {
    this.ticketService.getTickets().subscribe((data) => {
      this.tickets = data;
      this.loading = false;
    });
  }

  bookTicket(id: number) {
    this.message = 'Booking in progress...';
    this.ticketService.bookTicket(id).subscribe(() => {
      this.message = `✅ Ticket #${id} booked successfully!`;
    });
  }
}
