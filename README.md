# Energy Level App

This is a React Native application that displays the user's energy level using a chart.  
Data is mocked through an API client, and the chart is built with [react-native-gifted-charts](https://github.com/Abhinandan-Kushwaha/react-native-gifted-charts).  
The app also includes date selection (via BottomSheet + date picker) and switching between TODAY, YESTERDAY, and custom dates.

## Requirements

- Node.js >= 18
- npm or yarn
- Xcode (for iOS)
- Android Studio (for Android)

## Installation

```sh
npm install
npm run pods
```

iOS
```sh
npm run ios
```

Android
```sh
npm run ios
```

## Project structure

- `src/api/` – mock API for fetching energy level data
- `src/components/home` – UI components, including:
  - `Header` – Header of home screen
  - `EnergyChart` – line chart with energy
  - `EnergyLevelView` – section with date switch and chart
  - `CalendarModal` – date picker implemented with BottomSheetModal and react-native-date-picker
- `src/ui/` – base UI components (Text, Switch, Screen, etc.)
- `src/constants/` – global styles, colors, spacing

## Features

- 📊 **Energy chart** – shows energy level data by hour of the day  
- 📅 **Date selection** – today, yesterday, or any custom date  
- ⚡ **Mock API with latency** – simulates a real backend  
- 🎨 **Custom design** – gradients, smooth animations, and an interactive chart  
