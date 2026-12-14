# Smart VPN Launch for iOS

[Русский](README.md) | **English**

Automatically launch ChatGPT, YouTube, Instagram, and Telegram after connecting Happ Plus VPN and checking two network routes. An animated launch screen displays the current verification stage, elapsed time, and detected IP addresses. No VPS, MCP, API keys, or separate backend required.

> Unofficial project. Not affiliated with Happ, Apple, OpenAI, Google, Meta, or Telegram. Route verification is not a VPN security check, and access to the IP APIs does not guarantee access to the target application.

## How it works

```mermaid
flowchart TD
  A[iOS Home Screen shortcut] --> B[Connect Happ Plus]
  B --> C[Open Scriptable]
  C --> D[Parallel DIRECT and PROXY requests]
  D --> E{Two valid IPv4 addresses differ?}
  E -- Yes --> F[Run Finish shortcut]
  F --> G[Open application]
  E -- No --> H{Timeout reached?}
  H -- No --> D
  H -- Yes --> I[Show error screen, do not launch]
```

The scripts do not depend on a particular country, VPN server, or static IP address. Comparison works when split routing is configured correctly. Two different IP addresses can also occur without a VPN (for example, on an unstable network), so a negative control is essential. The check uses IPv4, not IPv6. The verification timeout is 15 seconds; overall launch time may be longer due to VPN connection setup, WebView loading, and network request timeouts.

## Requirements

- An iPhone with [Apple Shortcuts](https://apps.apple.com/app/shortcuts/id1462947752).
- [Scriptable](https://apps.apple.com/app/scriptable/id1405459188).
- Happ Plus with a configured, working VPN profile that supports the system VPN connection action and split routing.
- The target applications installed. Availability of system actions depends on iOS and app versions.

## 1. Configure Happ routing

Add these rules to your existing routing profile, keeping all other rules intact:

| Route | Rule |
|---|---|
| DIRECT | `full:api.ipify.org` |
| PROXY | `full:ipv4.icanhazip.com` |

Make sure higher-priority rules do not override these entries. Traffic for the target application must also be routed through the proxy according to your Happ rules. Back up your existing configuration before editing. Do not replace your subscription or entire routing profile with this fragment.

Routing editor: https://routing.happ.su/ru

## 2. Install the scripts

Open the relevant file in the [`scripts`](scripts/) directory, copy its **raw source code** (Raw), and paste it into a new Scriptable script. Name the script exactly as shown in the table, including spaces. All JavaScript files contain only ASCII characters; the Russian-language interface uses Unicode escape sequences to avoid text preview encoding issues on iPhone.

| Application | File | Scriptable name | Helper shortcut |
|---|---|---|---|
| ChatGPT | [JS](scripts/Smart-ChatGPT-UI.js) | `Smart Launch UI` | `Smart ChatGPT Finish` |
| YouTube | [JS](scripts/Smart-YouTube-UI.js) | `Smart YouTube UI` | `Smart YouTube Finish` |
| Instagram | [JS](scripts/Smart-Instagram-UI.js) | `Smart Instagram UI` | `Smart Instagram Finish` |
| Telegram | [JS](scripts/Smart-Telegram-UI.js) | `Smart Telegram UI` | `Smart Telegram Finish` |

## 3. Create the Finish shortcut

In Apple Shortcuts, create a new shortcut using the exact name from the last column above. Add just one action, **Open App**, and select the corresponding application. Do not add a VPN connection action or a Scriptable call to this helper shortcut: doing so may cause recursion.

## 4. Create the main shortcut

Create a separate shortcut for each application, for example `Smart ChatGPT UI`. Add these actions in order:

1. **Set VPN** → **Connect** → select the **Happ Plus** profile (or the actual name of your VPN profile).
2. **URL** → paste the address from the table below.
3. **Open URLs** → use the URL from the preceding action.

| Application | URL |
|---|---|
| ChatGPT | `scriptable:///run/Smart%20Launch%20UI` |
| YouTube | `scriptable:///run/Smart%20YouTube%20UI` |
| Instagram | `scriptable:///run/Smart%20Instagram%20UI` |
| Telegram | `scriptable:///run/Smart%20Telegram%20UI` |

No additional If action is required: verification is handled inside the script. The WebView is opened intentionally to display launch progress. On the first run, iOS may request permission to open apps and shortcuts. If the VPN is slow to connect, there may be a short pause before the WebView appears. On success, the script runs the separate Finish shortcut; on failure, the diagnostic screen remains visible and can be dismissed manually.

## 5. Add a Home Screen shortcut

Open the main shortcut → tap the menu next to its name → **Add to Home Screen**. Enter the application name, choose an image from the [`icons`](icons/) directory, then tap **Add**. Remove the original icon from the Home Screen **without uninstalling the app**. Shortcut icons do not support native unread notification badges.

| ChatGPT | YouTube | Instagram | Telegram |
|:--:|:--:|:--:|:--:|
| <img src="icons/chatgpt.png" width="96" alt="ChatGPT"> | <img src="icons/youtube.png" width="96" alt="YouTube"> | <img src="icons/instagram.png" width="96" alt="Instagram"> | <img src="icons/telegram.png" width="96" alt="Telegram"> |

The icons are unofficial generated images for personal shortcuts, not original application assets. Names and logos belong to their respective owners; the project license does not apply to them.

## 6. Verification and troubleshooting

- **VPN off:** run the script directly in Scriptable (not the main shortcut, which connects the VPN itself). Expect an error or timeout without launching the app.
- **VPN on:** run the script. If two different IPv4 addresses are detected, the Finish shortcut should run.
- **IPs match even with VPN enabled:** check the DIRECT/PROXY rules, routing priorities, DNS, and availability of both IP APIs.
- **IPs differ even with VPN disabled:** do not rely on this automation as a readiness check until the cause is understood.
- **Proxy detected but app did not open:** verify the exact Finish shortcut name and iOS permissions; run the helper manually to diagnose the issue.
- **VPN server switch:** repeat verification without modifying the source code.
- **No internet or unreachable VPN server:** the app should not open following an unsuccessful check.
- **Switching between Wi-Fi and cellular:** test both network modes separately.
- **Script works but the app cannot load data:** the target application's route may differ from the IP API's test route.

## Privacy and limitations

The scripts send requests only to `api.ipify.org` and `ipv4.icanhazip.com`. These external services can see the IP address of the corresponding connection. IP addresses are displayed locally; there is no separate telemetry or database. Redact your IP addresses and notifications before publishing screenshots. Do not use the IP comparison as a kill switch or a guarantee of anonymity. The project does not manage routing itself or intercept native app launches. A successful shortcut launch does not guarantee that the target service is operational.

## Tests

```bash
node --test tests/*.test.cjs
```

Tests execute the actual JavaScript files in Node.js with mocked Scriptable APIs. Network requests and time are simulated. This verifies program logic; it is not an iOS emulator.

Confirmed user-reported scenario: the Smart Launch screen for ChatGPT worked on an iPhone. The other apps and negative scenarios have not been independently confirmed on a device. See [QA report](QA.md).

## License

Code and written documentation: MIT. Third-party brands and images are excluded; see [LICENSE](LICENSE).
