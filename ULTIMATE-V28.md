# WhatsNep Ultimate v28 — QA (clean-room, functionality recreated, no proprietary code/assets/credentials)
Phase1 RE report: whatsnep-re/REVERSE-ENGINEERING-CLEANROOM.md (verified vs unknown documented)
Phase2 Architecture: GitHub Pages PWA + Firebase Auth/Firestore (rules server-side roles) + PeerJS/WebRTC + Android WebView wrapper. Next.js/Nest/Postgres/Redis/iOS need paid/server accounts — code-ready interfaces documented, not faked.
Phase3 UI: Aurora v27 + Ultimate hub nav (Home/Chatrooms/Games/Messages/Friends/Profile/Discover/Events/VIP/Gifts/Coins/Leaderboard/Notifications/Settings/Help/Admin links)
Phase4 Auth/Profile: existing email+verify/Google/reset/guest/invisible-presence; profile stats/badges/avatar
Phase5 Rooms/DM: existing realtime rooms, DM, reactions/reply/typing/read receipts
Phase6 Friends/presence/notifications/media: existing; closed-app push needs VAPID+push server (pending, SW handler ready)
Phase7 Games: room commands preserved + lobby CPU Low Card/Teen Patti free chips/TTT/Snakes/Trivia/Guess/Spin; server outcomes need backend (pending)
Phase8 Economy: coin/daily/VIP/gifts + device ledger; auto payment gateway needs merchant accounts (pending), credit only after real payment verify
Phase9 Admin/moderation: roles incl CEO/Room Owner matrix, AI moderation test+warn log+3-strike, admin real device stats (no fake platform numbers)
Phase10 Security/perf: Firestore rules, email hidden, no secrets client, aria/focus/44px, offline banner
Phase11 Deploy: web GitHub Pages + Android APK wrapper; iOS/backend pending accounts
Phase12 QA: syntax + jsdom smoke + live verify; Dfn phone test pending — not 100% until he confirms
