#!/bin/sh
echo "=== Oradent: one-time web database setup ==="
flutter pub get
dart run sqflite_common_ffi_web:setup
echo
echo "Done. Now run:  flutter run -d chrome --web-port 5000"
