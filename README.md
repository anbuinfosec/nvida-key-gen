# NVIDIA API Key Generator

A browser-console utility for generating NVIDIA NGC AI Playground API keys using your existing authenticated NVIDIA session.

**Repository:** [AnbuSoft/nvdia-key-gen](https://github.com/anbuinfosec/nvdia-key-gen)

## Features

- Uses your existing NVIDIA login session.
- Generates NVIDIA AI Playground API keys.
- Supports custom key expiration.
- Automatically downloads the API key response.
- No additional packages or installations required.

## Requirements

- A modern browser (Chrome, Edge, Firefox).
- An active NVIDIA NGC account.
- Access to the NVIDIA NGC API.
- An authenticated NVIDIA session.

## Usage

### 1. Open NVIDIA NGC

Visit:

https://ngc.nvidia.com/

Log in to your NVIDIA account.

### 2. Open Developer Console

Press:

| Operating System | Shortcut           |
| ---------------- | ------------------ |
| Windows / Linux  | `Ctrl + Shift + J` |
| macOS            | `Cmd + Option + J` |

Alternatively:

1. Right-click the page.
2. Select **Inspect**.
3. Open the **Console** tab.

### 3. Load the generator

Copy and execute the code from console.js in the browser console:

### 4. Get your API key

If successful:

- The generator displays the API key in the console.
- A file named `nvidia-api-key.txt` is downloaded.
- The downloaded file contains the generated API key and response information.

Keep your API key private.

## Console Paste Disabled?

Some browsers, particularly Chrome, display a self-XSS security warning when you attempt to paste code into DevTools.

You may see:

```text
Warning: Don't paste code into the DevTools Console
that you don't understand or haven't reviewed yourself.
```

This is a browser security feature intended to prevent malicious websites from tricking users into executing harmful code.

**What to do:**

1. Make sure you opened DevTools yourself on the official NVIDIA website.
2. Open the repository and inspect `src/console.js`.
3. Read and understand the code before executing it.
4. If you trust the code, follow the instructions displayed by your browser's DevTools to enable pasting.

On Chrome, the warning may instruct you to type:

```text
allow pasting
```

Type that phrase manually into the Console and press Enter if Chrome displays that instruction.

You can then paste the generator command.

**Security note:** Never paste commands from strangers or websites you do not trust. Never share your NVIDIA session cookies or API keys.

## Configuration

You can customize the generator by editing `src/console.js`.

For example:

```javascript
const expiryDate = "2126-05-08T08:00:00Z";
const keyName = "api";
```

Change these values according to your requirements.

## Troubleshooting

### HTTP 400 — Invalid Request

Example:

```text
ApiKeyPolicy.product doesnt match requirement: required: True
```

The API policy requires a `product` field.

The generator includes:

```javascript
{
  product: "nv-cloud-functions",
  scopes: ["invoke_function"],
  resources: [
    {
      id: "*",
      type: "account-functions"
    }
  ]
}
```

NVIDIA may change its API requirements, so an HTTP 400 error can also indicate that the request structure needs updating.

### HTTP 401 — Unauthorized

- Make sure you are logged into NVIDIA NGC.
- Refresh the NVIDIA website.
- Run the generator again.

### HTTP 403 — Forbidden

- Check your NVIDIA account permissions.
- Verify that your organization supports API key creation.

### Failed to download console.js

Check:

- Your internet connection.
- GitHub availability.
- Whether the repository is public.
- Whether `src/console.js` exists on the main branch.

### API key not found in response

NVIDIA may have changed its response structure. Inspect the API response and update the response extraction logic.

## Security

- Never publish generated API keys.
- Never commit API keys to GitHub.
- Do not share browser cookies or authentication tokens.
- Review source code before executing it.
- Use only accounts and organizations you are authorized to access.

This project does not require your NVIDIA password. It uses your existing authenticated browser session.

## Disclaimer

This is an independent community utility developed by **AnbuSoft**.

It is not affiliated with, endorsed by, or officially supported by NVIDIA.

Use it responsibly and at your own risk.

## Author

**AnbuSoft**

- GitHub: [@anbuinfosec](https://github.com/anbuinfosec)
- Telegram: [@AnbuSoft](https://t.me/AnbuSoft)
- Website: [anbuinfosec.dev](https://anbuinfosec.dev)

---

**Security is just an illusion.**
