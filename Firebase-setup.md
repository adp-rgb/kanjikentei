# V1.9.3.2 — local validation only
Do not deploy this build or publish its rules. Authentication is intentionally disabled outside explicit loopback emulator mode. Use synthetic records only and a fresh browser profile. Requires Node, Java compatible with Firebase CLI, internet for npm and Firebase browser SDK downloads.
1. Extract ZIP, open Terminal in extracted folder, run `npm install`.
2. Run `npm test` (13 rule assertions; starts/stops Firestore emulator). Stop if any fails.
3. Run `npm run emulators` in one terminal and `python3 -m http.server 8000 --bind 127.0.0.1` in another.
4. Open http://127.0.0.1:8000/?emulator=1 in two separate browser profiles. Create a synthetic email/password account in one; sign into the same account in the other. Do not use real credentials. Google popup is intentionally disabled.
5. Study in A; wait 15 seconds or Sync now. In B select Sync now and accept cloud pull if offered; compare progress. Repeat in reverse. Test offline changes, reconnect, simultaneous edits, conflict backup and resolution, guest migration, different-account isolation and sign-out. Record failures. Emulator UI: http://127.0.0.1:4000.
6. Generate all 11 exam sections, question paper, blank sheet and answers; compare against V1.9.2.2 with identical questions. Verify IDs and filenames. Test import/export and all tabs. Do not use real student data.
Physical phone testing is not supported by this loopback-only build. Two profiles simulate devices; a separately reviewed staging configuration is needed for physical devices. Production Firebase remains unchanged.
