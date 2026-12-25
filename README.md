# WhatsNep 🇳🇵

**Chat Together. Play Together. Stay Connected.**

Mig33-style social chatroom app by **DjNeshan (Neshan Rai)**.
Powered by DjNeshan · Developed by Neshan Rai · https://neshanrai.blogspot.com

Live: https://nepalianonymous.github.io/whatsnap/

## Features
- Login first: Gmail + Email/Password signup, forgot password, email verification, guest, Auto Login / Invisible
- Home dashboard: popular + recent rooms, daily reward, announcements
- Public chatrooms: live member count (n/80), live members
- 🌐 Public room add: Admin/Mod/D-Mod/Owner matra (Firestore `publicRooms`, staff-only rules) — sabai user le dekhchhan, staff le delete pani milcha; Games category room = gaming room
- Moderation: mute / kick / ban / unban, enforced in Firestore rules (Owner kahile mute/ban hudaina; message fail bhaye sanchhai mute chha ki check garera matra bhancha — false muted fix, member heartbeat le online count sahi)
- 🎮 Mig33 TEXT games — gaming room ma matra (Gaming Room / Quiz Arena / Dice & Cards + staff le banayeko Games room); aru room ma game command lock 🔒
- 🎮 Mig33 JOIN games: .dice .lowcard .highcard .rps .coin .cricket .ludo .ttt le table open huncha, sathi .join (wa JOIN button) garera join, host .start (45s auto-start, table full bhaye turuntai; eklo bhaye CPU) — turn-by-turn text move (roll/draw/rock-paper-scissors/head-tail/1-6/1-9), .players list, .leavegame; .quiz .guess .word .math .hangman open-join (answer type = join); bet optional host ko, jite dobbar
- 🎮 Game Lobby (screenshot style): bottom nav 🎮 Games / Home tile bata Game Zone LIVE, All/Multiplayer/Cards/Skill/Word filter, 17 game ko colorful PLAY NOW card, Recently Played, My Game Statistics (jiteko/hareko/level/coin), Gaming Room real online count — PLAY NOW le sidhai **tyahi game ko dedicated room** (e.g. Dice Battle Room, Low Card Room) ma lagchha ra tyo room ma **tyahi game matra** khelna milcha — arko game command lock 🔒, Games tab/cmd bar ma pani tyahi game matra dekhinchha; Rooms → Games category ma sabai 17 game room list chha
- 🆕 Naya free games (gambling chhaina): 🐍 `.snakes` Snakes & Ladders (2-4P, ⚡ auto roll, HD board 50, 🪜/🐍) · 🔴 `.connect` Connect Four (2P, column 1-7, HD board, CPU le win/block herchha) · 🧠 `.memory` Memory Match (open-join, card 1-12 type, 6 jodi, HD cards) · 🃏 `.highlow` High & Low (2-6P, real HD card, high/low guess) — nayan game ma bet chhaina, jite virtual coin prize matra; casino/gambling game ra paisa halne/nikalne system chhaina
- Full Mig33 chatroom: blue tab bar (Chat / Members / Games / Gifts / Seats), orange room header + online count, topic strip, white line-style chat (avatar + colored name + role tag, no bubbles), emoji bar + composer; old stacked-card room UI deleted
- Members drawer (Online count, colored names, Owner/Admin/Operator/D-Mod labels, ⋮ menu), 9 numbered voice seats, Gift Coin tabs (Gift/Hot/Event/Exclusive) with quantity + Send
- Operator menu (⋮ or tap a name in chat): Promote Admin (Owner) / Promote operator / Promote D-Mod / Remove operator, Mute 10min, Kick out, Ban/Unban — role-gated, staff protected from Mod actions
- Admin Dashboard: user/online/room/staff stat cards, searchable user table (email hidden)
- ⚡ AUTO DRAW + HD sabai game: dice/lowcard/highcard/rps/coin start bhaye pachi afai auto draw huncha; 🏏 cricket ball-by-ball FULL AUTO (manual 1-6 type garnu pardaina, type gare pani game chaldaina) — HD scorecard (pitch, bat vs bowl, score/target, ball dots, FOUR/SIX/OUT badge) harek ball ma; real HD playing card (suit+rank, deck bata duplicate nabhai), HD dice/coin/gift, quiz HD option card, guess HD number, word/hangman HD letter tiles, math HD panel, rps HD hand VS, tic-tac-toe HD board, ludo HD track, winner HD trophy — sabai visual room ma sabai member le dekhchhan; ludo auto-roll turn-by-turn, ttt ma nabhele auto move
- 🪙 WhatsNep Coin sabai ma: game bet (default 10), gift, shop — eutai coin wallet
- 🏪 Coin Buy Merchant system (Mig33 jasto): coin pack (100/500/1000/5000/10000) order, **💙 PayPal ID djneyodj@gmail.com** buy garne haru ko lagi Shop ma dekhaeko + copy button + PayPal payment option → Owner/App Merchant/Mentor le payment confirm garera approve → coin auto wallet ma; Merchant/Mentor role Admin le assign garne, seller le direct coin grant pani milcha (.buy command)
- 🎁 Gift send: room sabai lai wa member choose garera (⋮ menu bata pani), HD gift card, gift paye notification + inventory
- Voice seats, Shop, Avatar builder
- Friends by WhatsNep ID, requests, online/offline
- 🚪 Chatroom Leave: room header ma 🚪 Leave button + `.leave` command (confirm pachi member offline, Rooms ma farkinchha)
- Private chat ma 📷 photo / 🎬 video (10 MB samma, photo auto-compress) + 🎙️ voice message pathaune, 📞 voice call + 📹 video call, voice/video calls (WebRTC/PeerJS + STUN/TURN relay, reconnect, ringing timeout, camera fallback, ICE restart)
- 📲 Install app: Android Chrome install prompt + iPhone Safari Share → Add to Home Screen (steps modal, home/profile/top button, app shortcuts)
- 🔔 Notifications: private chat/voice, incoming call (ring+vibrate) / missed call, friend request, room @mention — permission button, unread badge, tap garda app khulchha
- Random Stranger (18+) + Sathi AI, Level/XP, VIP, notifications
- Owner/Admin/Mod/D-Mod roles + Admin Panel (djneshan = Owner/CEO/MD via owner login)
- 👤 Profile screenshot style (full change): cover photo + edit ✏️, round profile photo, name + verified U badge, nickname, country · Level, gender/member-since, blue Edit Profile button, Badges row, Statistics grid (Likes/Footprints/Friends/Chatrooms/Followers/Following/Gift Sent/Gift Received — friends/gift/room count real data bata), Recent Post + afno post garne; edit ma gender/nickname/cover photo thapiyo
- Email hidden from other users everywhere
- 🧭 Explore (clean-room naya layer): Feed post/like/save/share + Announcements, 24h Stories, Reels, Mail (WhatsNep ID ma), Leaderboard, Daily Spin/Streak/Missions/Weekly bonus, Discover people + Interests, Refer & Earn, Mentor/Merchant Apply, Support Ticket, Tournaments, Live room shortcut, Music search, Emoticon Store, Chat Theme, Entry Sound, Security PIN, 🌟 Plus (Progress Report, Reactions, Profile Styles, Broadcast, Visitors, Trending Rooms, Jackpot virtual, World Tap, Verified Apply, Saved/Search, Mail Read-All, Commands) — local-first, login garda Firestore sync (`wnPosts/wnStories/wnMail/wnTickets/wnApplications`)

## Backend
Firebase Auth + Firestore (project whatsnap-3e7e0), see firestore.rules.
Blogger (neshanrai.blogspot.com) is the official website/entry point; no passwords/private data in Blogger.

## Honest limits
Both pages must stay open for calls — call/chat notification app khulla/background huda matra aauchha, app purna banda bhaye push/ringing audaina (push backend chhaina). Call 100% guarantee hudaina: duijana online + permission + internet chahinchha, free TURN relay best-effort ho. Coins wallet device ma baschha; coin buy ma payment app bahira Owner/Merchant/Mentor sanga confirm huncha, app bhitra card/password chhaina — seller approve nagare coin aaudaina. Voice seats = stage presence, not group audio mixing. Guest = local only; login for live rooms/friends.

## License
MIT

## 🌍 Worldwide login fix
- Email signup/login/Gmail/forgot-password auto-retry (3x) on network failure; if account was created but response was lost, it signs in automatically.
- Firebase/PeerJS CDN fallback (jsDelivr) if the main CDN is blocked by VPN/ad-block/region.
- Clear Nepali message for `auth/network-request-failed`: turn VPN off, switch WiFi/mobile data, retry. Guest entry still works.

## 🎨 Color / Badge / Advance Games (v22)
- Admin Dashboard bright color: stat number haru rato/hariyo/pahenlo/gulabi ujyalo — kalo dekhine fix, profile card ko text pani clear
- djneshan = 👑 **MD · CEO · OWNER** gold badge (U hoina) — profile, post ra chatroom ma; aru verified user lai ✓, Admin/Operator/D-Mod/Merchant/Mentor lai afno role badge
- Profile Badges post/activity anusar: 1 post First Post · 5 Creator · 10 Star Poster · 25 Influencer, sathai game win/streak, gift sent/received, friends, level, coin-rich, style badge — naam sahit dekhinchha, post history (50 samma) save huncha
- 🎮 Advance games: 🟩 `.wordle` (5-letter, 6 chance, 🟩🟨 HD tiles, free) + 🂡 `.blackjack` Blackjack 21 (2-4P join table, hit/stand, real HD card, Ace=11/1, free) — Game Lobby ma 19 game, afnai dedicated room
- 🌟 Daily Challenge: harek din farak game, aaja jite +100🪙 bonus (ek din ma ek choti); 🔥 win streak/best streak, win % lobby + `.score` ma

## 👥 Friend Fix v24 — merged-rules mismatch
Live merged rules le `fromUid_toUid` doc ID + `status:"pending"` khojeko thiyo,
code le `from/to` auto-ID pathautheo — permission error ko karan tyahi.
Aba code le deterministic ID + `from/to` + `fromUid/toUid` + `status:"pending"`
pathauchha (strict fallback pani), request `to`/`toUid` duwai bata herchha,
Accept ma status accepted + delete. `firestore.rules` aba canonical full file
(wallets/coinTransactions/coinPurchases sahit) — **verbatim publish garnus,
merge nagarnus**. Cache `whatsnep-v24`.

## 👥 Friend Add Fix (v23)
- "Missing or insufficient permissions" fix: friend ID khojna aba `widIndex` (whatsnep-xxxx → uid/name, email chhaina) bata sidhai herinchha, users list query garnu pardaina; Firestore rules ma users/friends/friendRequests ko get/list/create spashta garieko chha — **rules publish garnu parchha**.
- ID matra (whatsnep- nabhayeko) hale pani milcha; pahilai friend bhaye bhancha; Accept garda duwai ko friend list ma thapinchha; friend list load nabhaye 🔄 Feri try button.
- Sathi le 1 choti login garera app kholeko hunu parchha (ID index tyahi bela banchha); guest ma friend add hudaina.

## 👥 Friend Fix v25 — SIMPLE rules
Permission error ajhai aayeko le friend rules ekdam simple: `widIndex`,
`friendRequests`, `users/{uid}/friends` — **login gareko user le matra**
read/write (guest lai hoina), field/status/doc-ID check chhaina.
Code pani eutai write path (fallback chain hataiyo), error ma step
(`lookup` / `request-write`) + v25 dekhinchha. `firestore.rules`
**verbatim publish garnus, merge nagarnus** — publish pachi editor ma
"v25 SIMPLE" dekhinchha ki verify garnus. Cache `whatsnep-v25`.
Tradeoff: signed-in user le arko ko friend request/index bigarna sakchha
(email/private data chhaina yaha) — chale pachi pachhi tight garna milcha.
