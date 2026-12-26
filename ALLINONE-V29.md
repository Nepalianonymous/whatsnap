# WhatsNep All-in-One v29

Web layer (additive, old systems preserved): animated splash screen, sticker bar (16 stickers insert into room/DM composer), GIF-by-link insert with validation, in-chat message search with highlight.
Backend (whatsnep-backend, local tested): Trivia + Snakes & Ladders server-authoritative games (answer hash only, never exposed), group DM create/add-member, privacy-scoped message search, slow-mode enforcement (429, staff exempt), sticker/gif/voice/image/video message types.
Tests: backend 18/18, web allinone 11/11, ultimate 17/17, aurora 35/35.
Pending (needs Dfn accounts/host): production backend deploy (Docker VPS+domain), Postgres/Redis wiring, push VAPID/FCM, TURN calls, payment gateway, iOS build (Mac + Apple Developer). None faked.
