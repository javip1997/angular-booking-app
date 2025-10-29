import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  constructor() {}

 //Dummy API: Simulate fetching tickets from a server
  getTickets(): Observable<any[]> {
    const dummyTickets = [
      { id: 1, movie: 'Avengers: Endgame', date: '2025-11-05', time: '7:00 PM', price: 250 },
      { id: 2, movie: 'Interstellar', date: '2025-11-06', time: '9:30 PM', price: 200 },
      { id: 3, movie: 'Inception', date: '2025-11-07', time: '6:00 PM', price: 180 },
    ];

    // Simulate API delay
    return of(dummyTickets).pipe(delay(800));
  }

  // Dummy API: Simulate booking a ticket
  bookTicket(ticketId: number): Observable<any> {
    const response = {
      success: true,
      ticketId,
      message: `Ticket #${ticketId} booked successfully!`
    };

    return of(response).pipe(delay(500));
  }
}
