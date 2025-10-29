import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TicketListComponent } from './components/ticket-list/ticket-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TicketListComponent],
  template: `
    <div class="app-container">
      <h1>🎟️ Sample Ticket Booking System</h1>
      <app-ticket-list></app-ticket-list>
    </div>
  `,
  styles: [`
    .app-container {
      text-align: center;
      padding: 20px;
      font-family: Arial, sans-serif;
    }
  `]
})
export class App {}
