# Availability System Documentation

## Overview
This document describes the comprehensive availability mechanism for the Triada booking system, handling both daily and weekly cruises with proper time slot management.

## Business Rules

### Ship Availability
- **Single Ship**: Only one ship is available for all cruises
- **Global Availability**: Bookings affect all cruise types

### Daily Cruises
- **Two Time Slots per Day**:
  - **Morning**: 9:30 AM - 2:30 PM (5 hours) - €450
  - **Evening**: 6:00 PM - 9:00 PM (3 hours) - €300
- **Independent Slots**: Morning and evening slots are independent
- **Same Day Booking**: Both slots can be booked on the same day

### Weekly Cruises
- **Duration**: 7 consecutive days (startDate + 6 days)
- **Price**: €2,100
- **Blocks All Slots**: Reserves the ship for all time slots during the entire period

### Conflict Rules
1. **Weekly blocks Daily**: A weekly booking prevents all daily bookings during its period
2. **Daily blocks Weekly**: A daily booking (either slot) prevents a weekly booking on that day
3. **Same Slot Protection**: Two daily bookings cannot use the same time slot on the same day

## Backend Implementation

### Database Model (`app/src/models/Booking.js`)

```javascript
{
  bookingNumber: String,
  user: ObjectId,
  service: 'daily' | 'weekly',
  startDate: Date,
  endDate: Date,
  timeSlot: 'morning' | 'evening' | null,
  cruiseType: 'day' | 'night' | null,
  price: Number,
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed',
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded',
  paymentMethod: String
}
```

### Static Methods

#### `checkAvailability(service, startDate, endDate, timeSlot)`
- Checks if a date range and time slot are available
- Returns: `{ available: boolean, conflicts: Array, reason: String }`
- Logic:
  - Finds all overlapping bookings (not cancelled)
  - For weekly: ANY overlap = unavailable
  - For daily: Checks for weekly conflicts OR same time slot conflicts

#### `getAvailableTimeSlots(date)`
- Gets available time slots for a specific date
- Returns: `{ available: boolean, morning: boolean, evening: boolean, reason: String }`
- Logic:
  - First checks for weekly bookings on this date
  - Then checks which daily time slots are taken

#### `getUnavailableDates(startDate, endDate)`
- Gets all unavailable and partially available dates in a range
- Returns: `{ unavailableDates: Array, partiallyAvailableDates: Array }`
- Logic:
  - Fully unavailable: Weekly bookings OR both daily slots taken
  - Partially available: Only one daily slot taken

### API Endpoints

#### `GET /api/availability`
Check availability for a specific booking request.

**Query Parameters**:
- `service`: 'daily' or 'weekly'
- `startDate`: ISO date string
- `endDate`: ISO date string (for weekly)
- `timeSlot`: 'morning' or 'evening' (for daily)

**Response**:
```json
{
  "success": true,
  "available": true/false,
  "service": "daily",
  "startDate": "2025-10-15",
  "endDate": "2025-10-15",
  "timeSlot": "morning",
  "conflicts": 0,
  "reason": null
}
```

#### `POST /api/availability/time-slots`
Get available time slots for a specific date.

**Body**:
```json
{
  "date": "2025-10-15"
}
```

**Response**:
```json
{
  "success": true,
  "date": "2025-10-15",
  "available": true,
  "morning": true,
  "evening": false,
  "reason": null
}
```

#### `GET /api/availability/dates`
Get unavailable dates in a date range.

**Query Parameters**:
- `startDate`: ISO date string
- `endDate`: ISO date string

**Response**:
```json
{
  "success": true,
  "startDate": "2025-10-01",
  "endDate": "2025-10-31",
  "unavailableDates": ["2025-10-15", "2025-10-20"],
  "partiallyAvailableDates": ["2025-10-18", "2025-10-25"]
}
```

#### `POST /api/bookings/create`
Create a new booking with availability validation.

**Body**:
```json
{
  "service": "daily",
  "cruiseType": "day",
  "timeSlot": "morning",
  "startDate": "2025-10-15",
  "endDate": "2025-10-15"
}
```

**Response**:
```json
{
  "success": true,
  "booking": {
    "_id": "...",
    "bookingNumber": "TRD000123",
    "service": "daily",
    "timeSlot": "morning",
    "cruiseType": "day",
    "startDate": "2025-10-15T00:00:00.000Z",
    "endDate": "2025-10-15T23:59:59.999Z",
    "price": 450,
    "status": "confirmed",
    "paymentStatus": "paid"
  }
}
```

**Error Response (409 Conflict)**:
```json
{
  "error": "Selected date/time slot is not available",
  "reason": "Time slot already booked",
  "conflicts": 1
}
```

## Frontend Implementation

### State Management (`app/src/components/common/BookingDrawer.js`)

```javascript
const [bookingData, setBookingData] = useState({
  service: 'daily',
  cruiseType: '',      // 'day' or 'night'
  timeSlot: '',        // 'morning' or 'evening'
  startDate: '',
  endDate: '',
});

const [unavailableDates, setUnavailableDates] = useState([]);
const [partiallyAvailableDates, setPartiallyAvailableDates] = useState([]);
const [availableTimeSlots, setAvailableTimeSlots] = useState({ 
  morning: true, 
  evening: true 
});
```

### Data Flow

1. **Month Change**: Fetch unavailable dates for the visible month
2. **Date Selection**:
   - Check if date is unavailable (show alert)
   - For weekly: Validate 7-day availability
   - For daily: Fetch and display available time slots
3. **Time Slot Selection**: Disabled if not available for the selected date
4. **Booking Submission**: Backend validates availability again before saving

### Calendar Visual Indicators

- **Red strikethrough**: Fully unavailable dates
- **Yellow dot**: Partially available (one slot taken)
- **Grey**: Past dates
- **Blue highlight**: Selected dates
- **Disabled cursor**: Cannot click unavailable/past dates

### Time Slot Cards

- **Opacity 0.4**: Disabled (not available)
- **Not-allowed cursor**: Cannot select
- **Dynamic based on selection**: Updates when date is selected

## Example Scenarios

### Scenario 1: Daily Booking
1. User selects "Ημερήσια Κρουαζιέρα"
2. User selects "Ημέρα" (morning slot, 9:30-14:30)
3. Calendar fetches unavailable dates
4. User clicks on October 15
5. System checks time slots for Oct 15
6. If morning available: Shows selected, enables checkout
7. If morning unavailable: Shows alert, disables "Ημέρα" card

### Scenario 2: Weekly Booking
1. User selects "Εβδομαδιαία Κρουαζιέρα"
2. Calendar shows weekly-blocked dates (red)
3. User clicks on October 15
4. System checks Oct 15-21 availability
5. If any day has a booking: Shows alert
6. If all clear: Selects Oct 15-21 range

### Scenario 3: Conflict Prevention
1. Ship has weekly booking Oct 15-21
2. Calendar shows Oct 15-21 as unavailable (red)
3. User cannot select any of these dates for daily
4. User tries Oct 22: Available (green), can proceed

### Scenario 4: Partial Availability
1. Ship has morning booking on Oct 15
2. Calendar shows Oct 15 with yellow dot
3. User clicks Oct 15
4. "Ημέρα" card is disabled (morning taken)
5. "Βράδυ" card is enabled (evening available)
6. User can book evening slot

## Testing Checklist

- [ ] Daily morning booking blocks morning slot only
- [ ] Daily evening booking blocks evening slot only
- [ ] Weekly booking blocks all dates and slots
- [ ] Cannot book daily on dates with weekly booking
- [ ] Cannot book weekly on dates with any daily booking
- [ ] Past dates are disabled
- [ ] Calendar updates when changing months
- [ ] Time slot availability updates when date is selected
- [ ] Error messages are clear and in Greek
- [ ] Booking creation validates availability on backend
- [ ] Unavailable dates show visual indicators
- [ ] Partially available dates show yellow dot

## Future Enhancements

1. **Admin Override**: Allow admins to override availability
2. **Maintenance Blocks**: Block dates for ship maintenance
3. **Capacity Management**: Add passenger limits per cruise
4. **Dynamic Pricing**: Adjust prices based on demand
5. **Multi-Ship Support**: Scale to multiple ships
6. **Booking Modification**: Allow users to change bookings with availability check
7. **Waitlist**: Queue users when dates are fully booked

