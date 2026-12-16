# WhatsNep 🇳🇵

**Chat Together. Play Together. Stay Connected.**

Mig33-style social chatroom app by **DjNeshan (Neshan Rai)**.
Powered by DjNeshan · Developed by Neshan Rai · https://neshanrai.blogspot.com

Live: https://nepalianonymous.github.io/whatsnap/

## Features
- Login first: Gmail + Email/Password signup, forgot password, email verification, guest, Auto Login / Invisible
- Home dashboard: popular + recent rooms, daily reward, announcements
- Public chatrooms: live member count (n/80), live members, create room
- Moderation: mute / kick / ban / unban, enforced in Firestore rules
- Room commands: .help .quiz .dice .gift .level .coins .members .rules .joke .coinflip
- Games inside the room: Dice, Low Card, Quiz, Number Guess, Tic-Tac-Toe
- Full Mig33 chatroom: blue tab bar (Chat / Members / Games / Gifts / Seats), orange room header + online count, topic strip, white line-style chat (avatar + colored name + role tag, no bubbles), emoji bar + composer; old stacked-card room UI deleted
- Members drawer (Online count, colored names, Owner/Admin/Operator/D-Mod labels, ⋮ menu), 9 numbered voice seats, Gift Coin tabs (Gift/Hot/Event/Exclusive) with quantity + Send
- Operator menu (⋮ or tap a name in chat): Promote Admin (Owner) / Promote operator / Promote D-Mod / Remove operator, Mute 10min, Kick out, Ban/Unban — role-gated, staff protected from Mod actions
- Admin Dashboard: user/online/room/staff stat cards, searchable user table (email hidden)
- Voice seats, gifts + coins, Shop, Avatar builder
- Friends by WhatsNep ID, requests, online/offline
- Private chat, voice messages, voice/video calls (WebRTC/PeerJS)
- Random Stranger (18+) + Sathi AI, Level/XP, VIP, notifications
- Owner/Admin/Mod/D-Mod roles + Admin Panel (djneshan = Owner/CEO/MD via owner login)
- Email hidden from other users everywhere
- Installable PWA (Android + iPhone)

## Backend
Firebase Auth + Firestore (project whatsnap-3e7e0), see firestore.rules.
Blogger (neshanrai.blogspot.com) is the official website/entry point; no passwords/private data in Blogger.

## Honest limits
Both pages must stay open for calls (no offline ringing/push). Coins/shop = local wallet, no real money. Voice seats = stage presence, not group audio mixing. Guest = local only; login for live rooms/friends.

## License
MIT
