# Guest Flight Details

A small Angular app where resort guests sign in and submit their arrival flight details.

- **Live app:** https://monster-app-71e75.web.app

## What it does

1. **Sign in** with email/password or Google (Firebase Authentication). The flight form is protected by a route guard, so signed-out visitors are always sent to the login page. Sign Up is intentionally left out because the brief only requires authentication. Reviewers can use the test account or Google sign-in.
2. **Enter flight details:** airline, flight number, arrival date and time, number of guests and optional comments, all validated in the form.
3. **Submit:** the app POSTs the details to the flight info API with the required `token` and `candidate` headers.
4. **Get a clear result:** a confirmation screen ("You're all set!") summarizes what was sent. If the request fails, an error banner explains why and keeps the guest's input so they can retry.

## Stack

- Angular 22
- Reactive Forms (typed)
- Angular Material (Material 3)
- Firebase JS SDK (Authentication) and Firebase Hosting

## Project structure

```
src/
  environments/environment.ts   Firebase config and flight API settings
  app/
    app.*                       Shell: toolbar (user and sign out) and router outlet
    app.routes.ts               /login, /flight (guarded); everything else goes to /flight
    auth/
      auth.service.ts           Firebase sign-in, sign-out, current user, friendly errors
      auth.guard.ts             authGuard (signed in only), guestGuard (signed out only)
    login/                      Login page (email/password and Google)
    flight/
      flight-info.ts            FlightInfoPayload interface (API contract) and form types
      flight-info.service.ts    Builds the payload and POSTs it to the API
      flight-form.*             Flight form, submitting state, success and error views
```

## Running locally

Requires Node 22.22+ and npm.

```bash
npm install
npm start          # http://localhost:4200
```

