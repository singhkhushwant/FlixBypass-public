# FlixBypass

A browser extension that bypasses Netflix household verification for uninterrupted streaming.

## Store Listings

- [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/flixbypass/)
- [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/ddfiepkngijjpldbjlhpidhefgledmia)

## What's New in v2.0

- **Works again:** Netflix moved its API endpoint, which broke the bypass. v2.0 matches the new endpoint.
- **Safari fixed:** the extension now runs in the page context reliably (requires Safari 16.4+).
- **Fewer permissions:** removed permissions the extension no longer needs.
- **One-time support page:** on your first Netflix visit after installing or updating, a page opens once to explain the update and offer an optional donation link. It never appears again, and nothing is tracked.

## Project Structure

```
FlixBypass/
├── src/                    # Shared extension source (all browsers)
│   ├── manifest.json       # Extension manifest (Manifest V3)
│   ├── background.js       # Background script — injects content script
│   ├── content.js          # DOM safety net — removes household modals
│   ├── inject_early.js     # Core bypass — patches fetch/XHR at document_start
│   ├── popup.html/css/js   # Extension popup UI
│   ├── update.html/css/js  # One-time welcome / support page
│   └── icons/              # Extension icons
├── safari/                 # Xcode project for Safari
│   └── FlixBypass/
│       ├── FlixBypass.xcodeproj
│       ├── FlixBypass/           # Container app (Swift)
│       └── FlixBypass Extension/ # Safari extension target
├── chrome/                 # Chrome-specific build
├── edge/                   # Edge-specific build
└── firefox/                # Firefox-specific build
```

## Installation

You can either clone this repository or simply download the pre-packaged zip files directly from the repository.

### Chrome & Edge
1. Download `FlixBypass-chrome.zip` (or `FlixBypass-edge.zip` for Edge) from this repository, or install directly from the [Edge Add-ons Store](https://microsoftedge.microsoft.com/addons/detail/ddfiepkngijjpldbjlhpidhefgledmia).
2. Extract the downloaded `.zip` file into a folder on your computer.
3. Open your browser and navigate to `chrome://extensions/` (or `edge://extensions/` for Edge).
4. Enable **Developer mode** (usually a toggle in the top right).
5. Click **Load unpacked** and select the extracted folder.

### Firefox
Install directly from the [Firefox Add-ons Store](https://addons.mozilla.org/en-US/firefox/addon/flixbypass/), or load it manually:
1. Download `FlixBypass-firefox.zip` from this repository.
2. Extract the downloaded `.zip` file into a folder on your computer.
3. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`.
4. Click **Load Temporary Add-on...**
5. Select the `manifest.json` file inside the extracted folder.

### Safari (macOS)

Safari enforces strict security protocols that make loading sideloaded extensions extremely difficult. Apple does not allow permanent installation of loose `.zip` files unless they are compiled into a macOS app.

**Installation (Requires Xcode, Apple ID & Safari 16.4+ on macOS 13.3+)**
*Note: This persists across restarts but requires compiling an app.*
1. Install **Xcode** from the Mac App Store (free).
2. Download the source code of this repository.
3. Open `safari/FlixBypass/FlixBypass.xcodeproj` in Xcode.
4. Go to `Xcode` → `Settings` → `Accounts` and sign in with your Apple ID.
5. In Xcode's main view, click the `FlixBypass` project on the left. In the **Signing & Capabilities** tab for BOTH the `FlixBypass` target and `FlixBypass Extension` target, select your Apple ID in the **Team** dropdown. Leave the **Bundle Identifier** fields filled in; the build fails if the extension's identifier is empty.
6. Press `⌘R` to build and run the app. A dummy app will open; you can close it.
7. Open Safari, go to **Safari** → **Settings** → **Extensions**, and enable **FlixBypass**.

## How It Works

The extension uses a three-layer defense to keep you streaming:
- **Response Interception:** Patches `fetch`/`XHR` in the page at document start and strips household verification data from Netflix's GraphQL responses before the page sees it.
- **Request Blocking:** Recognizes household-check requests (such as `CLCSInterstitialLolomo`) and answers them with an empty response instead of sending them to Netflix.
- **DOM Cleanup:** A background observer acts as a final safety net to visually remove any household modals that slip through.

## Development

Each browser folder is a standalone build. Shared files (`inject_early.js`, `content.js`, `update.*`) must stay identical, so copy changes to `chrome/`, `edge/`, `firefox/`, `src/` and `safari/FlixBypass/FlixBypass Extension/Resources/` (the folder Xcode builds from). Safari bundles resources flat, so its pages reference `icon128.png` instead of `icons/icon128.png`.

## License

MIT License — see [LICENSE](LICENSE) for details.
