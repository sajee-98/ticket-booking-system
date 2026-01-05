# Ticket Booking System Routes

## Public Routes

| Path              | Component      | Description              |
| ----------------- | -------------- | ------------------------ |
| `/`               | `Home`         | Home page                |
| `/signup`         | `Signup`       | User registration        |
| `/signin`         | `Signin`       | User login               |
| `/events`         | `Events`       | List of events           |
| `/event/:eventId` | `EventDetails` | View event details       |
| `/unauthorized`   | `Unauthorized` | Unauthorized access page |
| `*`               | `Error404`     | 404 error page           |

## Protected Routes (Requires Authentication)

| Path                  | Component         | Access Level           |
| --------------------- | ----------------- | ---------------------- |
| `/profile`            | `Profile`         | Any authenticated user |
| `/profile/edit`       | `EditProfile`     | Any authenticated user |
| `/profile/settings`   | `ProfileSettings` | Any authenticated user |
| `/bookings`           | `Bookings`        | Any authenticated user |
| `/booking/:bookingId` | `BookingDetails`  | Any authenticated user |

## Event Management Routes

| Path                   | Component      | Access Level                                            |
| ---------------------- | -------------- | ------------------------------------------------------- |
| `/events/create`       | `CreateEvent`  | Event Manager, Admin, Super Admin                       |
| `/event/:eventId/edit` | `EditEvent`    | Event Manager (Specific), Admin (Specific), Super Admin |
| `/manage/events`       | `ManageEvents` | Event Manager (Specific), Admin (Specific), Super Admin |

## Promotion Management Routes

| Path                     | Component      | Access Level                                            |
| ------------------------ | -------------- | ------------------------------------------------------- |
| `/promos`                | `Promos`       | Event Manager (Specific), Admin (Specific), Super Admin |
| `/promo/:promoCode`      | `PromoDetails` | Any authenticated user                                  |
| `/promos/create`         | `CreatePromo`  | Event Manager, Admin, Super Admin                       |
| `/promo/:promoCode/edit` | `EditPromo`    | Event Manager (Specific), Admin (Specific), Super Admin |

## Administrative Routes

| Path               | Component        | Access Level                                            |
| ------------------ | ---------------- | ------------------------------------------------------- |
| `/manage/users`    | `ManageUsers`    | Admin (Specific), Super Admin                           |
| `/manage/bookings` | `ManageBookings` | Event Manager (Specific), Admin (Specific), Super Admin |
| `/admin`           | `AdminDashboard` | Admin, Super Admin                                      |

## Route Structure

```txt
├── / (Home)
├── /signup
├── /signin
├── /events
│   ├── /create
│   └── /:eventId
│       └── /edit
├── /bookings
│   └── /:bookingId
├── /profile
│   ├── /edit
│   └── /settings
├── /promos
│   ├── /create
│   └── /:promoCode
│       └── /edit
├── /manage
│   ├── /users
│   ├── /events
│   └── /bookings
├── /admin
├── /unauthorized
└── * (404 Error)
```

## Implementation Status

### Public Pages

| Page          | Path              | Status | Notes       |
| ------------- | ----------------- | ------ | ----------- |
| Home          | `/`               | ✔️     | Implemented |
| Signup        | `/signup`         | ✔️     | Implemented |
| Signin        | `/signin`         | ✔️     | Implemented |
| Events List   | `/events`         | ✔️     | Implemented |
| Event Details | `/event/:eventId` | ✔️     | Implemented |
| Unauthorized  | `/unauthorized`   | ✔️     | Implemented |
| Error 404     | `*`               | ✔️     | Implemented |

### User Pages

| Page             | Path                  | Status | Notes           |
| ---------------- | --------------------- | ------ | --------------- |
| Profile          | `/profile`            | ✔️     | Implemented     |
| Edit Profile     | `/profile/edit`       | ✔️     | Implemented     |
| Profile Settings | `/profile/settings`   | ❌     | Not implemented |
| Bookings List    | `/bookings`           | ✔️     | Implemented     |
| Booking Details  | `/booking/:bookingId` | ✔️     | Implemented     |

### Event Management

| Page          | Path                   | Status | Notes           |
| ------------- | ---------------------- | ------ | --------------- |
| Create Event  | `/events/create`       | ✔️     | Implemented     |
| Edit Event    | `/event/:eventId/edit` | ✔️     | Implemented     |
| Manage Events | `/manage/events`       | ❌     | Not implemented |

### Promotion Management

| Page              | Path                     | Status | Notes       |
| ----------------- | ------------------------ | ------ | ----------- |
| Promotions List   | `/promos`                | ✔️     | Implemented |
| Promotion Details | `/promo/:promoCode`      | ✔️     | Implemented |
| Create Promotion  | `/promos/create`         | ✔️     | Implemented |
| Edit Promotion    | `/promo/:promoCode/edit` | ✔️     | Implemented |

### Administrative

| Page            | Path               | Status | Notes           |
| --------------- | ------------------ | ------ | --------------- |
| Manage Users    | `/manage/users`    | ❌     | Not implemented |
| Manage Bookings | `/manage/bookings` | ❌     | Not implemented |
| Admin Dashboard | `/admin`           | ❌     | Not implemented |
