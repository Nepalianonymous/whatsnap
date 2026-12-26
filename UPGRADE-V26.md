# WhatsNep v26 Upgrade — Migration Plan + QA Checklist

Stack decision: upgrade in place (single-file PWA + Firebase Auth/Firestore + PeerJS/WebRTC + GitHub Pages).
A Next.js/Vercel/Supabase rewrite cannot deploy on the current free GitHub Pages setup and would break
the live app, Explore/Plus, friends, rooms and game commands — so it was NOT done. All existing systems preserved.

## Migration map (old -> v26)
- Branding: WHATSNEP/Whats Nep -> WhatsNep everywhere in UI (URL repo name unchanged, GitHub Pages path).
- i18n: EN / नेपाली / Roman switcher (bottom-right), browser-language default, key UI strings translated.
  Full string extraction of every legacy inline string = pending (incremental, no hardcoded-string purge yet).
- Auth: existing email+password+verification, Google, password reset kept; Guest = "Guest mode (limited)";
  Invisible relabelled as presence status.
- Calls: existing WebRTC (PeerJS) + missed-call notify kept; call-history card added (local log).
  TURN server + ring-timeout server = pending owner setup (Metered/Twilio account + keys in env, never client).
- Push: service-worker push handler + in-app notification already present; closed-app Web Push needs
  VAPID keys + a push server (owner setup) — not faked.
- Presence: LIVE pill now shows real room online count, "Rooms open" when 0 — no fake LIVE.
- Coins: order timeline UI (Plan -> Payment -> Pending/Verified -> Approved -> Credit) added.
  eSewa/Khalti/PayPal auto-credit needs merchant accounts + server webhook — pending owner setup;
  manual verify after real payment remains, screenshot alone never credits.
- Accessibility: aria-labels auto-applied to emoji buttons, visible focus ring, 44px min targets.
- UI bugs: WHATSNEP fixed, orders loading skeleton times out with Retry (never stuck forever).
- Errors: offline banner, global error toast, existing retry/optimistic chat kept.

## QA checklist (10 issues)
1. Branding — PASS (UI/manifest WhatsNep; repo URL path unchanged)
2. i18n 3 locales — PARTIAL (switcher + key strings; legacy inline strings incremental)
3. Auth complete — PASS (verify/reset/Google/guest/invisible-status)
4. Calls WebRTC — PARTIAL (works both-online; TURN/ring server pending owner keys)
5. Closed-app push — PENDING owner VAPID + push server (handler ready, not faked)
6. Real presence — PASS (LIVE pill = real count)
7. Coin order flow — PARTIAL (timeline UI; auto gateway pending merchant setup)
8. Accessibility — PASS (labels/focus/44px; full WCAG audit pending)
9. UI bugs/skeletons — PASS (branding, order retry timeout)
10. Error handling — PASS (offline banner, error toast, retry)

Verified: all 6 inline scripts syntax-OK (node), rkado string = 0, WHATSNEP = 0.
Not verified: Dfn phone test, Lighthouse >=90, Playwright E2E — pending.
