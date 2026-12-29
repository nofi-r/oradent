@echo off
echo === Oradent: one-time web database setup ===
call flutter pub get
call dart run sqflite_common_ffi_web:setup
echo.
echo Done. Now run:  flutter run -d chrome --web-port 5000
pause
