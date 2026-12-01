<h1 align="center">Trip Invoice</h1>

<p align="center">A receipt-style travel invoice UI built with React Native Skia.</p>

<p align="center">
  <img
    src="https://github.com/user-attachments/assets/d76ce468-02b8-4558-8e4c-8eae49b9dadd"
    alt="Trip Invoice UI preview"
    width="224"
  />
</p>

Trip Invoice is a visual recreation of a travel payment screen, exploring custom canvas drawing, paper-like surfaces, and animation in React Native. The invoice is drawn with **React Native Skia**, while the surrounding header and payment footer use native React Native components.

Inspired by [OlabodeUIUX's original design on X](https://x.com/OlabodeUIUX/status/1980223564944203848).

## Demo

https://github.com/user-attachments/assets/a9ed1a35-6b30-4c7a-a0d9-6ce32d18c803

## What it explores

- A printer-style frame with gradients and inset shadows.
- A custom trapezoid paper shape, clipped content, and a paper entrance animation.
- Receipt typography, trip totals, and per-person payment rows.
- Paid/unpaid indicators and a payment progress display.
- Component-based composition of a Skia canvas.

## Scope

This is a **UI experiment using static sample data**. Payment, reminder, invoice download, sharing, and back controls are visual elements without connected actions. No backend, payment provider, or environment variables are required to explore the demo.

The layout is intended for portrait mobile screens. Small-screen layouts, dark mode, and web support need further validation; this repository does not document a tested device matrix.

## Tech stack

| Area | Technology |
| --- | --- |
| App framework | Expo SDK 54, React Native 0.81, React 19 |
| Language | TypeScript |
| Canvas rendering | React Native Skia 2.2 |
| Animation | React Native Reanimated 4 |
| Navigation | Expo Router |
| Layout and icons | React Native Safe Area Context, Expo Vector Icons |

## Getting started

### Requirements

- Node.js and npm compatible with Expo SDK 54.
- For a local iOS build: macOS, Xcode, and an iOS simulator or configured device.
- For a local Android build: Android Studio, the Android SDK, and an emulator or configured device.

### Install

```bash
git clone https://github.com/kagantemizkan/trip-invoice.git
cd trip-invoice
npm ci
```

### Run

```bash
# Start the Expo development server
npm start

# Build and launch the native app locally
npm run ios
npm run android
```

Choose the native command for your platform. The repository also defines `npm run web`, but the Skia web setup and rendering have not been validated here.

### Lint

```bash
npm run lint
```

The repository currently has no automated test suite. The starter `reset-project` command references a script that is absent from this repository and should not be used.

## Project structure

```text
app/                       Screen composition and Expo Router layout
components/Invoice/        Skia canvas and animated paper
components/Invoice/parts/  Paper geometry, totals, people, and status elements
components/UI/             Native header controls
theme/                     Theme context and color tokens
utils/                     Shared color utilities
assets/                    App icons and image assets
```

## Design credit

Original UI design by [OlabodeUIUX](https://x.com/OlabodeUIUX/status/1980223564944203848). This repository is an independent implementation exercise; the original design is credited to its creator.

## License

No license file has been added to this repository.
