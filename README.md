# Image → GPT Image Prompt

[English](README.md) | [简体中文](README.zh-CN.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue.svg)
![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4f7cff.svg?logo=googlechrome&logoColor=white)
![No Backend](https://img.shields.io/badge/Backend-not%20required-success.svg)

A local-first Chrome extension that converts any image on the web into a structured prompt for recreating it with GPT Image.

![Interface preview](docs/preview.svg)

## How it works

```text
Right-click an image
  → capture it as base64 in the Manifest V3 service worker
  → call a user-configured vision model through an OpenAI-compatible gateway
  → show the structured recreation prompt in an overlay
  → copy with one click
```

The default mode requires no project backend. Your API key is stored in `chrome.storage.local` and requests go directly from the extension to the provider you configure.

## Installation

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Choose **Load unpacked** and select the `extension/` directory.
5. Open the extension popup, enter an AiHubMix or compatible OpenAI API key, and save.

To use it, right-click an image and choose **Convert to GPT Image prompt**. Copy the generated prompt into GPT Image or another compatible image model.

## Configuration

The options page lets you change the API key, base URL, and vision model. The default model identifier is `gpt-5.5`; replace it with any identifier supported by your configured gateway.

An optional proxy implementation is available under `backend/` for deployments where the API key should stay on a server. See [`backend/README.md`](backend/README.md).

## Prompt strategy and limitations

The meta-prompt asks the vision model to describe the scene in a stable order: background, subject, details, visible text, composition, color palette, and constraints. It preserves visible copy, includes HEX colors, and suggests dimensions aligned to multiples of 16.

Prompt-only recreation is lossy and nondeterministic. Composition and major subjects can be close, but exact faces, dense text, and complex details may still differ. Reference-image editing is required for stronger pixel-level similarity and is not enabled by this extension.

## Repository layout

```text
extension/   Manifest V3 extension; load directly without a build step
backend/     Optional Vercel-compatible API proxy
store/       Store listing and privacy-policy material
docs/        Interface preview assets
```

## Privacy

The extension requests access to page images so it can process the image selected from the context menu. In direct mode, the selected image is sent only to the model provider configured by the user. Read [`store/PRIVACY.md`](store/PRIVACY.md) for the complete policy.

## License

[MIT](LICENSE) © 2026 realruian
