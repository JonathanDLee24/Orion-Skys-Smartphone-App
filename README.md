<div align="center">

<img src="assets/orion-skys-logo.png" alt="Orion Skys Drones logo" width="360" />

# Orion Skys Smartphone App

**One app to book, run, and get paid for drone light shows.**

*CSU Sacramento · CSC 190 / 191 Senior Project · Team Ciena*

![Expo SDK 57](https://img.shields.io/badge/Expo-SDK%2057-000020?logo=expo&logoColor=white)
![React Native 0.86](https://img.shields.io/badge/React%20Native-0.86-61DAFB?logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2023-F7DF1E?logo=javascript&logoColor=black)
![Jest](https://img.shields.io/badge/tests-Jest-C21325?logo=jest&logoColor=white)
![Platforms](https://img.shields.io/badge/platforms-iOS%20%7C%20Android%20%7C%20Web-D4FF00)
![Status](https://img.shields.io/badge/status-CSC%20190%20prototype-yellow)

</div>

---

## Table of contents

1. [Synopsis](#synopsis)
2. [Team Ciena](#team-ciena)
3. [Prototype](#prototype)
4. [What works today](#what-works-today)
5. [Architecture](#architecture)
6. [Entity relationship diagram](#entity-relationship-diagram)
7. [Developer instructions](#developer-instructions)
8. [Testing](#testing)
9. [Deployment](#deployment)
10. [Timeline](#timeline)
11. [Technical reference](#technical-reference)

---

## Synopsis

**Orion Skys** is a drone light show company. Every show depends on a long chain of paperwork and coordination: a client picks a date and venue, the airspace has to be cleared with the FAA, contracts and waivers are signed, deposits are collected, drones are checked in and verified as flight-ready, and a complete document package is delivered at the end. Today that work is spread across email, spreadsheets, QuickBooks and a paid third-party tool that costs the company about $6,000 a year.

The **Orion Skys Smartphone App** brings that whole workflow into one place, for three kinds of users:

| User | What they do in the app |
| --- | --- |
| **Clients** | Request a show date and venue, review fees, pay deposits, sign authorizations and receive their document package |
| **Employees / crew** | See the show schedule, manage events, check staff and guests in with QR codes, and review show documents |
| **Admins** | Monitor fleet readiness, log drone maintenance, track LAANC airspace approvals, attach payment receipts and deliver document dossiers |

The target workflow, set with our product owner, is:

```text
Airspace approval  →  Contract  →  Payment  →  Show design  →  Customer show approval
```

In **CSC 190** we designed the product in Figma and built a working front-end prototype in React Native (Expo) that runs on iOS, Android and the web. All data is mocked in memory. In **CSC 191** we will connect it to a real cloud backend, live payments, and the FAA and accounting integrations described in the [timeline](#timeline).

---

## Team Ciena

| Name | CSUS email | GitHub |
| --- | --- | --- |
| Ryan Hendricks | ryanhendricks@csus.edu | [@ryanhendricks1](https://github.com/ryanhendricks1) |
| Jonathan Lee | jlee24@csus.edu | [@JonathanDLee24](https://github.com/JonathanDLee24) |
| Dharmang Shah | djshah@csus.edu | [@dharmangshah](https://github.com/dharmangshah) |
| Saliman Noori | salimannoori@csus.edu | [@Noori2003](https://github.com/Noori2003) |
| Ivan Lin | ivanlin@csus.edu | [@0RandomGuy0](https://github.com/0RandomGuy0) |
| Wahid Sherzad | wahidsherzad@csus.edu | [@Wahid1sher](https://github.com/Wahid1sher) |

**Product owner:** Prashill Patel, Co-Founder, Orion Skys
**Course:** CSC 190 Senior Project Part I, California State University, Sacramento — instructor Kenneth Elliott

---

## Prototype

Screens below are captured from the running app (`npx expo start --web`) at iPhone size (390 × 844) unless marked as desktop. The same code runs natively on iOS and Android through Expo.

### Sign in and client booking

| Welcome | Employee sign-in | Dashboard | Pick date & venue |
| :---: | :---: | :---: | :---: |
| <img src="docs/images/01-welcome.png" width="200" /> | <img src="docs/images/02-employee-login.png" width="200" /> | <img src="docs/images/03-employee-dashboard.png" width="200" /> | <img src="docs/images/04-booking-date-venue.png" width="200" /> |

| Review request | Request received | Your events | My Account |
| :---: | :---: | :---: | :---: |
| <img src="docs/images/05-booking-review.png" width="200" /> | <img src="docs/images/06-booking-submitted.png" width="200" /> | <img src="docs/images/07-your-events.png" width="200" /> | <img src="docs/images/08-my-account.png" width="200" /> |

### Payments, documents and check-in

| Airspace coverage | Checkout | Payment authorized | Document dossier |
| :---: | :---: | :---: | :---: |
| <img src="docs/images/09-fee-review.png" width="200" /> | <img src="docs/images/10-checkout.png" width="200" /> | <img src="docs/images/11-payment-authorized.png" width="200" /> | <img src="docs/images/12-document-dossier.png" width="200" /> |

| Client sign-off | Employee QR badge | Accessibility |
| :---: | :---: | :---: |
| <img src="docs/images/13-client-signoff.png" width="200" /> | <img src="docs/images/14-employee-qr.png" width="200" /> | <img src="docs/images/15-accessibility.png" width="200" /> |

### Admin and fleet operations

| Admin dashboard | Fleet manifest | LAANC dashboard | Drone maintenance | Equipment alert |
| :---: | :---: | :---: | :---: | :---: |
| <img src="docs/images/16-admin-dashboard.png" width="160" /> | <img src="docs/images/17-fleet-manifest.png" width="160" /> | <img src="docs/images/18-laanc-dashboard.png" width="160" /> | <img src="docs/images/19-drone-downtime.png" width="160" /> | <img src="docs/images/20-equipment-alert.png" width="160" /> |

### Desktop layout

The app is responsive: phones get a single column, tablets and desktops get multi-column layouts.

<img src="docs/images/21-desktop-dashboard.png" alt="Employee dashboard on desktop" width="100%" />
<img src="docs/images/22-desktop-booking.png" alt="Booking step on desktop" width="100%" />

---

## What works today

Everything below runs in the prototype. There is **no backend yet**, so data lives in memory and resets when the app reloads, and no real payments, emails or FAA requests are made.

- **Sign-in** — employee and admin sign-in, with a five-attempt lockout for admins
- **Booking wizard** — three steps (date & venue → review → request), one show per day, past time slots disabled, time zone taken from the venue's postal code, and recovery when a date was just taken
- **Events** — Requests / Upcoming / Past feeds, event details, show-brief upload, and cancellation that frees the date
- **Payments** — airspace insurance coverage, an itemized checkout with integer-cent math, and authorized / partial / declined results modeled on Stripe webhooks
- **Documents** — a per-show dossier (agreements, waivers, receipts, FAA flight plans), PDF generation, payment-receipt attachment with an audit log, and a delivery-status preview
- **Signatures** — client sign-off with a drawn or typed signature, liability clauses and pending signatures
- **QR check-in** — personal employee QR badge, scanner screen, and success/failure results
- **Fleet** — serialized drone manifest with search, battery telemetry, drone pairing, maintenance/downtime logging, a missing-equipment alert that locks show readiness, and a LAANC compliance dashboard
- **Accessibility** — one switch for larger text, high contrast, large touch targets and reduced motion, plus screen-reader labels throughout
- **Offline handling** — a "Connection lost" overlay when the device goes offline

For a screen-by-screen breakdown, see the [technical reference](docs/TECHNICAL_REFERENCE.md).

---

## Architecture

```mermaid
flowchart LR
    subgraph Client["Orion Skys app (Expo / React Native)"]
        UI["Screens<br/>src/screens"] --> C["Shared components<br/>src/components"]
        UI --> S["Service layer<br/>src/services"]
        S --> U["Utilities<br/>fees · calendar · time zones"]
    end

    S -. "CSC 190: in-memory mocks" .-> M[("Session state")]
    S -- "CSC 191: REST API" --> API["Backend API"]
    API --> DB[("Cloud database")]
    API --> Stripe["Stripe<br/>payments"]
    API --> QB["QuickBooks<br/>accounting"]
    API --> FAA["FAA / LAANC<br/>airspace"]
    API --> Mail["Email<br/>receipts & dossiers"]
```

| Layer | Technology |
| --- | --- |
| App framework | Expo SDK 57 (managed), React Native 0.86, React 19.2 |
| Navigation | React Navigation native stack |
| Language | JavaScript |
| Styling | React Native `StyleSheet` with a shared theme (`src/theme.js`) |
| Key libraries | `expo-camera`, `expo-document-picker`, `expo-file-system`, `expo-sharing`, `react-native-qrcode-svg`, `react-native-svg`, NetInfo |
| Testing | Jest with `jest-expo` and `react-test-renderer` |
| Project management | Jira (ticket prefix `OSPSA-`), GitHub pull requests, Figma |

Each file in `src/services/` stands in for a future API endpoint, so the screens will not need to change when the backend arrives — only the service internals will.

---

## Entity relationship diagram

This is the planned data model for the CSC 191 backend. It is derived from the mock services the prototype already uses (bookings, payments, receipts, signatures, fleet, maintenance and dossiers).

```mermaid
erDiagram
    CLIENT ||--o{ BOOKING : requests
    CLIENT ||--o{ CONTACT : has
    VENUE ||--o{ BOOKING : hosts
    BOOKING ||--|| EVENT : "becomes"
    EVENT ||--|| CONTRACT : "governed by"
    EVENT ||--|| DOSSIER : "documented in"
    EVENT ||--o{ LAANC_AUTHORIZATION : requires
    EVENT ||--o{ SHOW_ASSIGNMENT : uses
    EVENT ||--o{ CHECK_IN : records
    CONTRACT ||--o{ PAYMENT : "paid by"
    CONTRACT ||--o{ SIGNATURE : "signed with"
    PAYMENT ||--o| RECEIPT : produces
    DOSSIER ||--o{ DOCUMENT : contains
    DOSSIER ||--o{ DELIVERY : "sent as"
    RECEIPT ||--o{ AUDIT_ENTRY : "tracked by"
    DRONE ||--o{ SHOW_ASSIGNMENT : "assigned to"
    DRONE ||--o{ MAINTENANCE_RECORD : has
    EMPLOYEE ||--o{ CHECK_IN : performs
    EMPLOYEE ||--o{ MAINTENANCE_RECORD : logs

    CLIENT {
        uuid id PK
        string company_name
        string email
        string phone
    }
    CONTACT {
        uuid id PK
        uuid client_id FK
        string name
        string title
        string email
    }
    VENUE {
        uuid id PK
        string name
        string street
        string city_country
        string postal_code
        string time_zone
    }
    BOOKING {
        uuid id PK
        string reference "REQ-YYYYMMDD-HHMM"
        uuid client_id FK
        uuid venue_id FK
        date show_date "one active show per day"
        time start_time
        int drone_count
        int duration_minutes
        string status "pending | confirmed | completed | cancelled"
        datetime submitted_at
    }
    EVENT {
        uuid id PK
        uuid booking_id FK
        string title
        string choreography
        string brief_file_url
    }
    CONTRACT {
        uuid id PK
        uuid event_id FK
        string contract_number
        int total_cents
        string currency
        string status
    }
    PAYMENT {
        uuid id PK
        uuid contract_id FK
        int amount_cents
        string method "card | ACH | check | Zelle | wallet"
        string status "authorized | partial | declined | refunded"
        string stripe_payment_id
        datetime paid_at
    }
    RECEIPT {
        uuid id PK
        uuid payment_id FK
        string transaction_id
        string file_url
        string payer_name
    }
    AUDIT_ENTRY {
        uuid id PK
        uuid receipt_id FK
        string action "ATTACHED | REPLACED | REMOVED"
        string actor
        datetime at
    }
    SIGNATURE {
        uuid id PK
        uuid contract_id FK
        string signer_name
        string mode "draw | keypad"
        text signature_data
        datetime signed_at
    }
    DOSSIER {
        uuid id PK
        uuid event_id FK
        string status
        datetime compiled_at
    }
    DOCUMENT {
        uuid id PK
        uuid dossier_id FK
        string type "agreement | waiver | receipt | flight_plan"
        string file_url
        string status "verified | pending"
    }
    DELIVERY {
        uuid id PK
        uuid dossier_id FK
        string recipient
        string subject
        string status "sent | delivered | bounced"
        datetime sent_at
    }
    LAANC_AUTHORIZATION {
        uuid id PK
        uuid event_id FK
        string authorization_id
        int max_altitude_ft
        string window
        string status "approved | pending | denied"
    }
    DRONE {
        string id PK "SF-Q-001"
        string rfid
        string faa_registration
        string state "available | maintenance | grounded"
        int battery_pct
        int flight_hours
    }
    SHOW_ASSIGNMENT {
        uuid id PK
        uuid event_id FK
        string drone_id FK
        string segment "show | RTK anchor | observer"
        string verification "verified | missing | failed"
    }
    MAINTENANCE_RECORD {
        uuid id PK
        string drone_id FK
        uuid employee_id FK
        string issue
        string work_performed
        string resulting_state
        datetime scheduled_for
        datetime closed_at
    }
    EMPLOYEE {
        uuid id PK
        string name
        string role "crew | admin"
        string qr_code
    }
    CHECK_IN {
        uuid id PK
        uuid event_id FK
        uuid employee_id FK
        string person_type "staff | guest"
        datetime scanned_at
    }
```

A static copy of the diagram is in [`docs/images/erd.png`](docs/images/erd.png).

---

## Developer instructions

### Requirements

- Node.js **22.13 or newer** and npm
- For phones: the **Expo Go** app (SDK 57), or an Android emulator / iOS simulator (macOS needed for iOS)

### Install and run

```bash
git clone https://github.com/JonathanDLee24/Orion-Skys-Smartphone-App.git
cd Orion-Skys-Smartphone-App
npm install
npx expo start          # then scan the QR code with Expo Go, or press a / i / w
```

Browser only:

```bash
npx expo start --web
```

### Demo accounts

These are local demo credentials, not real authentication.

| Role | Username | Password | Opens |
| --- | --- | --- | --- |
| Employee / client | `test` | `password1234` | Employee dashboard |
| Admin | `admin` | `admin1234` | Admin dashboard |

### Suggested demo path

1. **Employee Sign In** → **+ Schedule a show** → tap a date → **Continue to booking review** → **Submit booking request**
2. **EVENTS** tab → open a show → manage or cancel it
3. **ACCOUNT** → **Review booking fees** → **Proceed to Checkout** → **Continue to Payment Portal**
4. **ACCOUNT** → **Review documents** → pick a show → **Reconcile & Generate Complete PDF**
5. Back to Welcome → **Admin Sign In** → **Fleet** → **FLAG / SERVICE** on a drone, then **LAANC**

### Project layout

```text
App.js               Navigation stack and offline overlay
app.json             Expo configuration
assets/              Logo and images
src/screens/         One file per screen
src/components/      Shared UI (layout, buttons, calendar, nav bars, signature pad…)
src/services/        Mock data services; swap these for real API calls
src/utils/           Fees, calendar and time-zone helpers
src/theme.js         Colors, spacing and breakpoints
__tests__/           Jest test suites
docs/                Technical reference and README images
```

### Contributing

- Each Jira story gets its own branch named after the ticket, e.g. `OSPSA-317-Staging-Downpayment`
- Open a pull request into `main`; a teammate reviews before merging
- Run `npm test` before pushing

> **CSC 191 to do:** add backend setup (environment variables, database migrations, API keys for Stripe / QuickBooks / email), coding standards and a PR checklist.

---

## Testing

### Current state (CSC 190)

```bash
npm test                      # run all Jest suites
npm test -- --runInBand       # run serially
```

The project has **41 Jest suites with 268 tests** covering routing, booking rules, fees and payments, sign-off, fleet and maintenance, accessibility, and phone / tablet / desktop layouts. On the last run (10 Dec 2026), **261 tests passed and 7 failed**. The failures are in the booking wizard, time-zone, cancellation, dashboard and manifest suites; most depend on the current date and need fixed test dates.

### CSC 191 plan — *placeholder*

- [ ] Fix the date-dependent tests by mocking the system clock
- [ ] Add API integration tests against a test database
- [ ] Add end-to-end tests for the booking → payment → dossier path
- [ ] Use Stripe test mode for payment tests
- [ ] Run tests automatically on every pull request (GitHub Actions)
- [ ] Device testing on physical iPhone and Android phones
- [ ] User acceptance testing with Orion Skys

---

## Deployment

### Current state (CSC 190)

The prototype runs locally through Expo. A static web build can be produced with:

```bash
npx expo export --platform web
```

### CSC 191 plan — *placeholder*

- [ ] Choose and set up cloud hosting for the API and database (starting on free tiers)
- [ ] Separate development, staging and production environments
- [ ] Build iOS and Android releases with EAS Build
- [ ] Distribute test builds through TestFlight and Google Play internal testing
- [ ] Host the web version
- [ ] Secrets management for Stripe, QuickBooks and email keys
- [ ] Monitoring, logging and backups
- [ ] Handoff documentation for Orion Skys

---

## Timeline

Taken from our Jira board ([OSPSA backlog](https://csus-team-ie9grfd5.atlassian.net/jira/software/projects/OSPSA/boards/34/backlog)): **75 user stories, 261 story points** in total under the epic *OSPSA-1 Orion Skys Portal Smartphone App*. Sprints are two weeks long.

| | Stories | Story points |
| --- | :---: | :---: |
| Done in CSC 190 (Sprints 1–4) | 37 | 115 |
| Remaining (Sprint 5 + CSC 191) | 38 | 146 |

### CSC 190 — Fall 2026 (completed)

| Sprint | Dates | Pts | Key stories delivered |
| --- | --- | :---: | --- |
| Sprint 1 | Oct 11 – Oct 19 | 27 | Welcome screen (OSPSA-33), settings (48), client QR check-in pass (65), client dashboard (66), connection-lost overlay (67), drone manifest (258), fee review & checkout (340) |
| Sprint 2 | Oct 20 – Nov 2 | 33 | Booking wizard (70), final review (57), booking receipt (56), scheduling conflict (58), QR scan results (72, 75), admin SSO sign-in (284), PDF dossier (313), payment result (373) |
| Sprint 3 | Nov 7 – Nov 16 | 26 | Employee QR code (40), events dashboard (68), event details (69), liability clauses (270), sign authorization (274), pending signatures (280), login lockout (285), admin dashboard (286) |
| Sprint 4 | Nov 16 – Nov 30 | 29 | LAANC dashboard (63), failed QR scan (78), drone flight hours (251), maintenance warnings (252), drone downtime (253), missing equipment (254), drone check-in (259), receipts (265, 317), dossier email review / status / resend (327, 333, 339), accessibility (457) |
| Sprint 5 | Nov 30 – Dec 14 | 28 | *Planned:* payment info (49), cancellation request & confirmation (51, 52), support form (53), session timeout (287), split payments (367), refunds (388) |
| — | Dec 11 | — | **Senior Project Showcase** |

### CSC 191 — Spring 2027 (planned)

Sprints 6–8 are already scheduled in Jira. Sprints 9–12 are our **proposed** schedule for the 66 points still in the unscheduled backlog. Final delivery to Orion Skys is due **May 20, 2027**.

| Sprint | Dates | Pts | Goal | Stories |
| --- | --- | :---: | --- | --- |
| Sprint 6 | Jan 25 – Feb 8 | 33 | **Fees, contracts & QuickBooks** | RFID flight duration (250), shared-payment permissions (289), contract archive (308), dossier progress (322), document download (345), itemized entry fee (350), site deposit terms (356), fleet-size pricing (387), QuickBooks sync status (424) |
| Sprint 7 | Feb 8 – Feb 22 | 13 | **Load-out & payment testing** | Bulk equipment scan (255), contract audit trail (295), end-to-end payment testing (410) |
| Sprint 8 | Feb 22 – Mar 8 | 6 | **Payment polish** | Consistent, error-free payment screens (411), app credits page (71) |
| Sprint 9 *(proposed)* | Mar 8 – Mar 22 | 20 | **Backend live & real payments** | Database connection (456), login data validation (455), admin email/password login (283), card payments (354), itemized receipt (404) |
| Sprint 10 *(proposed)* | Mar 22 – Apr 5 | 19 | **Camera QR & RFID** | Camera QR scanning (42), welcome buttons (36), RFID load-out workflow (256), RFID pairing (257), account hub (50) |
| Sprint 11 *(proposed)* | Apr 5 – Apr 19 | 21 | **Airspace & flight ops** | Event map & live telemetry (59), venue profile (60), NOTAM feed (64), TFR intercept warning (233), controlled-airspace warning (430) |
| Sprint 12 *(proposed)* | Apr 19 – May 3 | 6 | **Client support & release prep** | Coordinator message thread (54), client support dashboard (55), app store / TestFlight builds |
| — | May 3 – May 20 | — | **Final testing, user acceptance with Orion Skys, handoff** | — |
| — | **May 20, 2027** | — | **Final delivery** | — |

```mermaid
gantt
    title Orion Skys project timeline (from Jira)
    dateFormat YYYY-MM-DD
    axisFormat %b %d
    section CSC 190
    Sprint 1 · 27 pts                  :done, 2026-10-11, 2026-10-19
    Sprint 2 · 33 pts                  :done, 2026-10-20, 2026-11-02
    Sprint 3 · 26 pts                  :done, 2026-11-07, 2026-11-16
    Sprint 4 · 29 pts                  :done, 2026-11-16, 2026-11-30
    Sprint 5 · 28 pts                  :active, 2026-11-30, 2026-12-14
    Showcase                           :milestone, 2026-12-11, 0d
    section CSC 191 (scheduled in Jira)
    Sprint 6 · fees, contracts, QuickBooks · 33 pts   :2027-01-25, 2027-02-08
    Sprint 7 · load-out, payment testing · 13 pts     :2027-02-08, 2027-02-22
    Sprint 8 · payment polish · 6 pts                 :2027-02-22, 2027-03-08
    section CSC 191 (proposed)
    Sprint 9 · backend + card payments · 20 pts       :crit, 2027-03-08, 2027-03-22
    Sprint 10 · camera QR + RFID · 19 pts             :2027-03-22, 2027-04-05
    Sprint 11 · airspace + flight ops · 21 pts        :2027-04-05, 2027-04-19
    Sprint 12 · support + release prep · 6 pts        :2027-04-19, 2027-05-03
    Testing, UAT, handoff                             :2027-05-03, 2027-05-20
    Final delivery                                    :milestone, 2027-05-20, 0d
```

---

## Technical reference

The full screen-by-screen documentation — every route, the booking rules, the design system, responsive breakpoints, mock services, test coverage and known limitations — is in **[docs/TECHNICAL_REFERENCE.md](docs/TECHNICAL_REFERENCE.md)**.

### Known limitations

- No backend: data resets on reload, and two devices cannot see each other's bookings
- Demo credentials are stored in the app and are not secure
- Payments, emails, FAA/LAANC checks and QuickBooks sync are simulated
- The QR scanner screen does not use the camera yet

---

<div align="center">

Built by **Team Ciena** at California State University, Sacramento · for **Orion Skys Drones**

</div>
