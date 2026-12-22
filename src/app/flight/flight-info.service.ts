import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { FlightDetails, FlightInfoPayload } from './flight-info';

@Injectable({ providedIn: 'root' })
export class FlightInfoService {
  private readonly http = inject(HttpClient);

  /** Sends the flight details to the API and resolves with the payload that was sent. */
  async submit(details: FlightDetails): Promise<FlightInfoPayload> {
    const payload = toPayload(details);
    const { url, token, candidate } = environment.flightApi;
    try {
      await firstValueFrom(
        this.http.post(url, payload, {
          headers: new HttpHeaders({ token, candidate }),
          responseType: 'text',
        }),
      );
      return payload;
    } catch (error) {
      throw new Error(toMessage(error));
    }
  }
}

export function toPayload(details: FlightDetails): FlightInfoPayload {
  const payload: FlightInfoPayload = {
    airline: details.airline.trim(),
    arrivalDate: toIsoDate(details.arrivalDate),
    arrivalTime: details.arrivalTime,
    flightNumber: details.flightNumber.trim().toUpperCase(),
    numOfGuests: Number(details.numOfGuests),
  };
  const comments = details.comments.trim();
  if (comments) {
    payload.comments = comments;
  }
  return payload;
}

/** Formats the calendar date the guest picked as YYYY-MM-DD, without shifting it through UTC. */
function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Any failure that is not in the hands of customer will fail gracefully 
 * and provides contact information for the administrator. 
 * The raw server response goes to the console.
 */
function toMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse && error.status === 0) {
    return 'We couldn’t reach the server. Check your connection and try again.';
  }
  console.error('Flight info submission failed', error);
  const reference = error instanceof HttpErrorResponse ? ` (error ${error.status})` : '';
  return `Something went wrong on our side and your flight details weren’t saved${reference}. Please try again later, or contact the administrator at admin@monsterrg.com if the problem continues.`;
}
