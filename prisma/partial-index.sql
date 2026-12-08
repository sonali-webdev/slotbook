-- Append this to the generated init migration.sql (see setup steps).
-- One ACTIVE booking per slot; cancelled bookings do not block rebooking.
CREATE UNIQUE INDEX "Booking_active_slot_key"
ON "Booking" ("date", "startTime")
WHERE "status" <> 'CANCELLED';
