# 📞 WhatsNap 🇳🇵 — Free Video & Voice Call, Voice Messages

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-Open_WhatsNap-25d366?style=for-the-badge)](https://nepalianonymous.github.io/whatsnap/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![No Sign-up](https://img.shields.io/badge/No_Sign--up-No_Phone_Number-blue)](#how-it-works)

**WhatsNap** is a free, WhatsApp-style calling app that runs entirely in your browser — **free video calls, voice calls, voice messages and chat.** Sign in with **Gmail** for a real verified ID that stays the same, or use guest mode with no sign-up. You get a short ID, share it with a friend, and talk. Audio goes peer-to-peer with WebRTC.

### 👉 Try it now: https://nepalianonymous.github.io/whatsnap/

## ✨ Features

| Feature | What it does |
|---|---|
| 📹 **Free video call** | Peer-to-peer WebRTC video — camera on/off, switch camera, mute, timer |
| 📞 **Free voice call** | Real peer-to-peer WebRTC call — mute, hang up, call timer, incoming-call screen |
| 🔐 **Gmail sign-in** | Firebase Google login — verified email ✓, profile photo, fixed real ID (`whatsnap-…`) |
| 🎙️ **Voice messages** | Tap mic, record, tap again to send — plays right in the chat |
| 💬 **Chat** | Instant text messages with timestamps, WhatsApp-style bubbles |
| 🆔 **No sign-up** | Your ID (e.g. `whatsnap-x7k2p9`) is created instantly and remembered on your device |
| 🔗 **Share invite** | One-tap Copy / Share your ID via any app |
| 📱 **Mobile friendly** | Dark theme, big touch buttons, works on phone & desktop browsers |

## 🚀 How it works

1. Open the [live demo](https://nepalianonymous.github.io/whatsnap/) — you instantly get **Your ID**.
2. **Share** your ID with a friend (Copy / Share button).
3. Your friend opens WhatsNap, pastes your ID, and taps **📹 Video** / **📞 Voice** (or **💬 Chat** first).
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

If WhatsNap helped you call someone free:

- ⭐ **Star this repo**
- 👤 **Follow [@Nepalianonymous](https://github.com/Nepalianonymous)** for more free tools
- 🌐 Visit **[neshanrai.blogspot.com](https://neshanrai.blogspot.com)** — free tools, games & daily posts
- 📈 Try **[Viral Trading Tools](https://nepalianonymous.github.io/viral-trading-tools/)** — 9 free trading calculators

## ⚠️ Disclaimer

WhatsNap is an independent open-source project by **DJ Neshan**. It is **not affiliated with WhatsApp or Meta**. Calls depend on both users' internet connection and browser microphone permission; it is not a replacement for emergency calls.

## 📄 License

[MIT](LICENSE) — free to use, fork and improve.

## 🎲 Random Stranger Chat (18+) + 🌸 Sathi AI
- **Random Stranger**: tap 🎲, confirm 18+, get matched with another online WhatsNap user for anonymous text chat (voice/video call also works, ID hidden). Next / Report / Block buttons included; blocked users never rematch on your device.
- **Sathi AI**: a friendly rule-based Nepali AI companion (clearly labelled AI, not a person) to chat with anytime, e.g. while waiting for a stranger.
- Safety: never share phone/address/password/money with strangers. No server stores chats; reports/blocks are stored on your device.
