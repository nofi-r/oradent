# Oradent - Smart Dental Care (Flutter + SQLite)

## Run on Chrome (3 steps)
```bash
flutter pub get
dart run sqflite_common_ffi_web:setup      # ONE TIME ONLY - adds sqlite3.wasm + sqflite_sw.js to /web
flutter run -d chrome --web-port 5000      # keep the same port every time!
```
(Windows: just double-click `setup_web.bat`. In VS Code you can also press F5 and pick
"Oradent (Chrome, fixed port 5000)".)

**Why the fixed port?** In Chrome the database lives inside the browser (IndexedDB) and is tied to
the address `localhost:PORT`. A different port = a different, empty database.

**Demo login:** demo@oradent.com / 123456   (or tap Sign Up and create your own account)

## Run on Android
`flutter run` with an emulator or phone connected. No extra setup, same code.

## Screens (12)
Splash -> Onboarding (3 pages) -> Login / Sign Up -> Main app with bottom navigation:
Treatments (tabs + search + drawer) -> Treatment Detail -> Book / Reschedule Appointment
Dentists (list + detail sheet) | My Appointments (Scheduled / Completed / Cancelled) | Profile (edit + stats + logout)

## Database (lib/database/database_helper.dart) - the only file that contains SQL
| Table | Purpose |
|---|---|
| users | patient accounts (password stored as SHA-256 hash) |
| treatments | 8 treatments (seeded from your original list) |
| dentists | 4 dentists (seeded) |
| appointments | bookings, FK to user / treatment / dentist |
| settings | remembers who is logged in |

CRUD: Create = book appointment, sign up | Read = lists, joins | Update = reschedule, status, profile | Delete = delete appointment.
A UNIQUE partial index stops two active bookings for the same dentist, date and time.

## Folder structure
```
lib/
  main.dart
  database/  database_helper.dart, db_factory*.dart (picks web or mobile SQLite)
  models/    treatment, dentist, appointment, app_user
  screens/   splash, onboarding, login, register, main_shell, home, detail,
             book_appointment, appointments, dentists, profile
  widgets/   common.dart     utils/  helpers.dart, session.dart
```

## Troubleshooting
- **"Failed to load sqflite_sw.js / sqlite3.wasm"** -> run `dart run sqflite_common_ffi_web:setup` once.
- **Data disappeared in Chrome** -> you ran on a different port, or cleared site data.
- **Want a fresh database** -> Chrome DevTools (F12) > Application > IndexedDB > delete, or uninstall the Android app.
- Changed the table structure? Raise `version` in `openDatabase` and add `onUpgrade` (see Part 8 of the manual).
