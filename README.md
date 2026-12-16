# 📞 WhatsNep 🇳🇵 — Free Video & Voice Call, Voice Messages

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-Open_WhatsNep-25d366?style=for-the-badge)](https://nepalianonymous.github.io/whatsnap/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![No Sign-up](https://img.shields.io/badge/No_Sign--up-No_Phone_Number-blue)](#how-it-works)

**WhatsNep** is a free, WhatsApp-style calling app that runs entirely in your browser — **free video calls, voice calls, voice messages and chat.** Sign in with **Gmail** for a real verified ID that stays the same, or use guest mode with no sign-up. You get a short ID, share it with a friend, and talk. Audio goes peer-to-peer with WebRTC.

### 👉 Try it now: https://nepalianonymous.github.io/whatsnap/

> Your ID now shows as **`whatsnep-…`** everywhere in the app. Old IDs still connect (the app normalizes them automatically), and the live URL/repo name stays the same so existing links keep working.

## ✨ Features

| Feature | What it does |
|---|---|
| 📹 **Free video call** | Peer-to-peer WebRTC video — camera on/off, switch camera, mute, timer |
| 📞 **Free voice call** | Real peer-to-peer WebRTC call — mute, hang up, call timer, incoming-call screen |
| 🔐 **Gmail sign-in** | Firebase Google login — verified email ✓, profile photo, fixed real ID (`whatsnep-…`) |
| 🎙️ **Voice messages** | Tap mic, record, tap again to send — plays right in the chat |
| 💬 **Chat** | Instant text messages with timestamps, WhatsApp-style bubbles |
| 🆔 **No sign-up** | Your ID (e.g. `whatsnep-x7k2p9`) is created instantly and remembered on your device |
| 🔗 **Share invite** | One-tap Copy / Share your ID via any app |
| 📱 **Mobile friendly** | Dark theme, big touch buttons, works on phone & desktop browsers |

## 🚀 How it works

1. Open the [live demo](https://nepalianonymous.github.io/whatsnap/) — first screen is **Login / Sign up / Forgot password** with the WhatsNep logo (Gmail, email+password, or Guest). After login you land on the **Chats** screen: story strip + friend list (online/offline) + your ID.
2. **Share** your ID with a friend (Copy / Share button).
3. Your friend opens WhatsNep, pastes your ID, and taps **📹 Video** / **📞 Voice** (or **💬 Chat** first).
4. Allow microphone/camera permission — talk free! 🎉

Both people just need the page open in a modern browser (Chrome recommended). Calls and voice messages travel **directly between the two browsers** (WebRTC via the free PeerJS broker for connection setup only) — no server stores your audio or messages.

## 🛠️ Run it yourself

Single file, no build step:

```bash
git clone https://github.com/Nepalianonymous/whatsnap.git
cd whatsnap
# open index.html in a browser, or serve it:
npx serve .
```

> Note: microphone access needs HTTPS or `localhost` — GitHub Pages works out of the box.

## ⭐ Support

If WhatsNep helped you call someone free:

- ⭐ **Star this repo**
- 👤 **Follow [@Nepalianonymous](https://github.com/Nepalianonymous)** for more free tools
- 🌐 Visit **[neshanrai.blogspot.com](https://neshanrai.blogspot.com)** — free tools, games & daily posts
- 📈 Try **[Viral Trading Tools](https://nepalianonymous.github.io/viral-trading-tools/)** — 9 free trading calculators

## ⚠️ Disclaimer

WhatsNep is an independent open-source project by **DJ Neshan**. It is **not affiliated with WhatsApp or Meta**. Calls depend on both users' internet connection and browser microphone permission; it is not a replacement for emergency calls.

## 📄 License

[MIT](LICENSE) — free to use, fork and improve.

## 🎲 Random Stranger Chat (18+) + 🌸 Sathi AI
- **Random Stranger**: tap 🎲, confirm 18+, get matched with another online WhatsNep user for anonymous text chat (voice/video call also works, ID hidden). Next / Report / Block buttons included; blocked users never rematch on your device.
- **Sathi AI**: a friendly rule-based Nepali AI companion (clearly labelled AI, not a person) to chat with anytime, e.g. while waiting for a stranger.
- Safety: never share phone/address/password/money with strangers. No server stores chats; reports/blocks are stored on your device.

## 🔐 Email/Password + Editable ID + Premium UI
- **Sign up / Login** with email + password (Firebase Auth), show/hide password, forgot-password reset email, email verification.
- **Gmail users can set a password** in Profile Edit, then log in with email+password too.
- **Editable display name + custom ID** (`whatsnep-<your-id>`, 3–20 chars). Honest limit: without a database, a custom ID is reserved only while you're online; if someone else is using it, the app falls back to your default ID and tells you. Custom ID is remembered on that device/browser.
- **Messenger-style UI**: login-first screen with logo, then Chats (stories + friend list) / Random / Story / Profile bottom tabs, full-screen chat with back button + call buttons, gradient message bubbles, profile edit (name, photo, ID, password) in the Profile tab.
- **Call/voice reliability**: ICE restart on disconnect, PeerJS reconnect with backoff, visibility-change reconnect, 25s chat heartbeat, voice messages sent in 64 KB chunks and reassembled (large voice notes no longer fail as one giant packet).

> ⚠️ One-time Firebase Console step for the owner: Authentication → Sign-in method → **Email/Password → Enable**. Until then email signup shows a clear in-app message. Gmail login already works.

## 👥 Friends, Online/Offline, Profile Photo, Status/Story
- Add friend by WhatsNep ID → friend request → Accept; friend list shows 🟢 online / offline + last seen, with 💬 chat / 📞 voice / 📹 video buttons.
- Profile photo upload (compressed), status text, and 24-hour story (text + photo) visible to friends.
- Login users: data syncs via **Cloud Firestore**. Guests: local device only.
- **One-time Firebase setup (admin):** Console → Firestore Database → Create database (production mode) → Rules → paste `firestore.rules` from this repo → Publish. Until then the app falls back to local friend list and shows a setup hint.

## 📲 Install as App (PWA — Android + iPhone)
WhatsNep is an installable PWA (`manifest.webmanifest` + `sw.js` + icons).
- **Android (Chrome):** open the live link → tap **📲 Install App** (or browser menu ⋮ → *Install app*).
- **iPhone (Safari):** open the live link → **Share ⬆️ → Add to Home Screen → Add**.
Installed, it opens full-screen from the home screen with the Nepali logo. Calls still need both people online with the app open — no offline ringing/push.

## 🏠🎮 WhatsNep ULTIMATE (Mig33-style)
- **Neon blue/black gaming UI** (#050812 / #00A8FF / #00E5FF / #805CFF)
- **Rooms**: Nepal Chat, Worldwide, Friendship, Music, Gaming, Entertainment, Technology + create your own room, category filter, search, live room chat (Firestore when logged in, local for guest)
- **Games**: 🎲 Dice Battle, 🧠 Quiz Challenge, 🔢 Number Guess, 🏆 leaderboard, 🪙 coins + daily reward (local wallet)
- **Gifts**: 🌹❤️🎂🚗🏍️👑💎🇳🇵 send to friend ID with coins, gift history
- **Notifications center** + browser notification permission
- **Admin panel** (owner only): users/online/rooms/friends/coins/gifts stats + announcement
- Branding: **Powered by neshanrai.blogspot.com · Created by DJNeshan**

> Firestore: publish updated `firestore.rules` (rooms/messages) in Firebase Console for live room chat across users.

## 🏠 Full Mig33 System — Room Moderation · Level/XP · Room Gifts · Private Chat
- **👥 Room members**: login users ko live member list (online, role badge) harek room ma.
- **🛡️ Moderation wired**: D-Mod+ le 🔇 Mute 10 min, Mod+ le 👢 Kick (1 min rejoin block), Admin/Owner le 🚫 Ban / ✅ Unban, staff le message 🗑️ delete. Sajaya paune user ko app ma turuntai lagu huncha (mute ma message pathauna mildaina, kick/ban ma room bata bahira + rejoin block) ra Firestore rules le pani muted/banned user ko message rokchha. Staff role **email bata** assign gare cloud moderation power chalchha.
- **⭐ Level/XP**: room message +5, private chat +3, game +10, gift +15, room join +10/day, daily login +25. Level up ma coin bonus. XP profile bar + Games ma dekhinchha, login bhaye Firestore ma sync huncha.
- **🎁 Gifts in rooms**: room bhitrai member chhanera wa room sabai lai gift — thulo gift animation message sabai le dekhchhan, coins katinchha.
- **💬 Private chat from room**: member list wa message batai 💬 private chat, 📞 voice call, ➕ friend add.
- Guest mode: local device matra (live member/moderation/gift-sync ko lagi login chahinchha). Coins/XP local wallet + XP cloud sync; real paisa hoina.

## 🏠 Full Mig33 From Login — Classic Login · Home · Shop · Avatar
- **Classic Mig33-style login**: blue gradient, white panel, orange Login button, logo banner — Login / Sign up / Forgot / Gmail / Guest (same Firebase backend).
- **Home** (login pachi first screen): menu tiles — Rooms, Friends, Shop, Games, Avatar, Profile, Random, Story, Daily Reward + announcement.
- **Bottom menu**: 🏠 Home / 💬 Rooms / 🛍️ Shop / 🎮 Games / 👥 Friends / 👤 Profile.
- **🛍️ Shop**: coins le frame (Gold/Neon/Royal/Nepal), background (Himalaya/Sunset/Night) ra title (Star/King/Queen) kinnus, inventory, equip — profile bar/header ma frame + Home ma title dekhinchha. Coins local wallet, real paisa hoina.
- **🧑‍🎨 Avatar builder**: face + accessory + background + frame chhanera canvas bata profile photo banaunus (header/friend/call ma dekhinchha, login bhaye Firestore sync try).
- Sabai purano system same: login, friends, rooms+moderation, games, gifts, call/voice, Random, Sathi AI, PWA, Owner/Admin/Mod/D-Mod.

## 🎨 Screenshot Redesign + 🔒 Email Privacy
- **Yellow classic login**: yellow/orange gradient, oval logo, white inputs, orange Login button, **Auto Login** (Firebase persistence) + **Login as Invisible** (presence offline) checkboxes, bottom bar — Create Account / Fun Things To Do / Help. Login/Sign up/Forgot/Gmail/Guest sabai same backend.
- **Blue rooms list**: white rows, coloured room icons, **OFFICIAL / PLAY GAMES** group headers, live member count **(n/80)** (login users, Firestore members), **Recent Rooms** section.
- **Dark chat**: near-black chat screen, blue sent bubbles, grey received bubbles.
- **Purple friends**: dark-purple friend screen, **Online / Offline** groups with counts, round avatars with green ring.
- **VIP profile + gifts**: gold-ring avatar, Wealth / Popular / VIP levels (coins, friends+gifts, XP bata), role/level/coins badges, Edit Profile + Send Gift buttons; gift tabs **All / Hot / Event / Exclusive** (price anusar filter).
- **Neon games**: existing Dice/Quiz/Number Guess + naya **🃏 Low Card** ra **❌ Tic-Tac-Toe vs CPU** (coins/XP same wallet).
- **Moderation dashboard**: Admin Panel mathi Reports/Blocked, Audit log, Members, Gifts cards (staff matra).
- **🔒 Email privacy**: aru user ko profile/room/friend/chat ma email **kahile dekhdaina** — display name email fallback hataiyo, afno profile ma pani "🔒 Email hidden · Verified ✓" matra, role list ma email mask, purano doc ma email naam bhaye UI le mask garchha, ra Firestore rules ma role doc (email-keyed) Owner/Admin bahek aru le list garna mildaina. **Admin: updated `firestore.rules` Firebase Console ma publish garnus.**
- Sabai purano system same: login, friends, rooms+moderation, level/XP, shop/avatar, gifts, call/voice, Random, Sathi AI, PWA, Owner/Admin/Mod/D-Mod. Branding: Powered by neshanrai.blogspot.com · Created by DJNeshan.

## Room Games (chatroom bhitra matra)
- Standalone Games page/nav hataiyo — Dice, Low Card, Quiz, Number Guess, Tic-Tac-Toe chatroom join garepachi room bhitra matra khelnu milchha.
- Game result room message bhayera sabai member le dekhchhan (login bhaye Firestore live; guest local).


## ⚡ A-Z Room System
Room commands (`.help .quiz .dice .gift .level .coins .members .seats .rules .joke .coinflip`), room quiz with A/B/C answers in chat (+20 coins), 8 voice seats with mic toggle, gifts and levels inside the room. Branding: Powered by neshanrai.blogspot.com · Created by DJNeshan.
