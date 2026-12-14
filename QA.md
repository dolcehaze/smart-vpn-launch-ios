# QA report

## Offline checks

Command: `node --test tests/*.test.cjs` (Node.js 22).

28 tests passed, 0 failed. Each of the four actual scripts was checked for ASCII-only source and syntax; mocked WebView HTML was checked for embedded JS syntax and readable Russian text. Scenarios per app: immediate readiness, delayed readiness, matching IPv4 addresses, network error, malformed IPv4, user cancellation. Successful cases check the correct Finish shortcut URL. Failure cases verify no launch. The mock clock advances on retry sleeps; real network timeout and iOS lifecycle are not modeled.

Source inspection: no personal IP addresses from the original setup, known token patterns, or VPN subscription URLs found in the four scripts. PNG metadata removed by re-encoding; original phone screenshots are not included.

## Device acceptance

| Scenario | Status | Evidence |
|---|---|---|
| ChatGPT launcher | PASS (user-reported) | User confirmed the corrected Smart Launch UI worked |
| YouTube launcher | NOT RUN | No explicit device test result |
| Instagram launcher | NOT RUN | No explicit device test result |
| Telegram launcher | NOT RUN | No explicit device test result |
| VPN off negative control | NOT RUN | Requires iPhone |
| VPN server unreachable | NOT RUN | Requires iPhone |
| VPN server switch | NOT RUN | Requires iPhone |
| Wi-Fi / cellular transition | NOT RUN | Requires iPhone |
| Shortcut permissions and fresh install | NOT RUN | Requires iPhone |

## Known limitations

Different IPv4 addresses are only a heuristic for split routing, not proof of tunnel state, security, or target app reachability. External IP API failure prevents launch. iOS foreground transitions and shortcut prompts may vary. A failed attempt can leave the error screen open until dismissal. Timeout excludes time spent establishing VPN and loading the UI; network request timeouts may add overhead. No live network checks were performed as part of this offline test suite.
