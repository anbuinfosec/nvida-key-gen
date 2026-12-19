# NVIDIA NGC Key Generator

A Chrome extension for generating NVIDIA NGC AI Playground API keys using your existing NVIDIA login session.

## Features

- Automatic NVIDIA organization detection.
- Manual organization fallback.
- Fixed API key name: `AnbuSoft`.
- Expiration date selection.
- Generate and copy API keys.
- AnbuSoft extension logo and icons.
- Official AnbuSoft Telegram channel link.

## Installation

### 1. Download the extension

1. Visit the [GitHub Releases](https://github.com/anbuinfosec/nvida-key-gen/releases) page.
2. Download the latest extension ZIP file.
3. Extract the downloaded ZIP to a folder on your computer.

### 2. Install in Chrome

1. Open Google Chrome.
2. Visit `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the extracted extension folder (the folder containing `manifest.json`).
6. The AnbuSoft NVIDIA NGC Key Generator extension is now installed.

### 3. Generate an API key

1. Sign in to [NVIDIA NGC](https://ngc.nvidia.com/) in the same Chrome profile.
2. Open the AnbuSoft extension.
3. Allow it to detect your NVIDIA organization automatically.
4. If automatic detection fails, enter your organization name or ID manually.
5. Select an expiration date.
6. Click **Generate API Key**.
7. Copy your generated API key.

## API Key Information

The API key name is permanently set to:

`AnbuSoft`

Users cannot change the key name through the extension.

## AnbuSoft Community

Telegram channel: https://t.me/AnbuSoft

## NVIDIA API Compatibility

The extension currently uses these previously observed NVIDIA API endpoints:

- `GET /user-context`
- `POST /v3/orgs/{orgName}/keys/type/AI_PLAYGROUNDS_KEY`

NVIDIA may change its API endpoints, authentication requirements, response formats, or key policies. Consequently, API key generation is not guaranteed to work with every NVIDIA account or future API version.

## Security & Privacy

- API requests are sent directly to NVIDIA.
- Generated API keys are not sent to AnbuSoft or third-party servers.
- Generated keys are not persistently stored by the extension.
- Your NVIDIA login session remains managed by your browser.
- Treat generated API keys as passwords. Never share them publicly.

## License

See the repository's LICENSE file for licensing information.

---

**Developed by AnbuSoft**

Telegram: https://t.me/AnbuSoft
