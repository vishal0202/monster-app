/** Request body expected by the flight info API */
export interface FlightInfoPayload {
  airline: string;
  arrivalDate: string;
  arrivalTime: string;
  flightNumber: string;
  numOfGuests: number;
  comments?: string;
}

/** Raw values from the flight details form. */
export interface FlightDetails {
  airline: string;
  flightNumber: string;
  arrivalDate: Date;
  arrivalTime: string;
  numOfGuests: number;
  comments: string;
}
