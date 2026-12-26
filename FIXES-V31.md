# WhatsNep v31 — composer / offline / voice / gift rule / small ads (2026-12-26)
- Composer fix: sticker bar was inside composer flex row squeezing text input invisible (screenshot). Bar moved above composer, hidden by default, emoji toggle; room+DM input always visible, sticky above bottom nav, clear placeholder.
- Offline DM: text/voice stored in Firestore wnMail (published rules), recipient gets history + notification when online/app open. Real WhatsApp-like anytime message. Closed-app push still needs FCM/VAPID server (not faked).
- Call request stored in wnMail + notification; live call still needs both online/app open.
- Voice message room (🎙️ in room composer, kind=voice, audio player) + PVT (stored, offline delivered). 60s / size cap.
- Profile: tap chat head name/avatar = profile sheet.
- Gift rule (Dfn): chatroom gift only when >2 (3+) real users in room; clear message otherwise, coins not deducted.
- Ads: small Adsterra banner box 320x50 home+rooms, sandboxed no top-navigation/popunder/redirect. Muted video: existing video zone key not recorded — needs WhatsNep site video zone in Adsterra (not faked).
- v30 fixes preserved (dedupe, Gmail gate, spin 1/day, lang Settings, real name, ID hide).
