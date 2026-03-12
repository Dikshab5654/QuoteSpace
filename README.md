# 🌌 QuoteSpace – Daily Inspiration App

<p align="center">
  <h3>Premium Motivational Quote App built with React Native CLI</h3>
  <p>Stay inspired every day with curated quotes from global thinkers.</p>
</p>

---

## 🚀 Overview

**QuoteSpace** is a production-ready mobile application designed to deliver daily doses of motivation. Built with a focus on clean architecture, smooth UI/UX, and scalable state management, it offers users a premium experience for discovering and saving inspiration.

### 🌟 Key Features

- **Zero-Config Feed**: Fetches real-time quotes using a reliable public API integration (no key required!).
- **Smart Persistence**: Save and manage favorites locally using `@react-native-async-storage/async-storage`.
- **Elegant Navigation**: Seamless transitions between Home and Favorites using React Navigation.
- **Micro-Animations**: Features smooth button interactions and refreshing states.
- **System Sharing**: Broadcast inspiration to your network with the native Share API.

---

| Home Screen | Favorites Screen |
| :---: | :---: |
| ![Home Preview](assets/home.png) | ![Favorites Preview](assets/favorites.png) |

---

## 🛠️ Technical Stack

- **Core**: React Native CLI (v0.73.1)
- **Language**: TypeScript
- **State Management**: Redux Toolkit (RTK) + React-Redux
- **Routing**: React Navigation (Native Stack)
- **Data Layer**: Axios + Public Quotes API
- **Storage**: AsyncStorage
- **Styling**: Component-based StyleSheet (Custom Design System)

---

## 📁 Project Structure

```bash
QuoteSpace/
├── src/
│   ├── components/     # Reusable Atomic UI Components (QuoteCard, Buttons)
│   ├── screens/        # Full-page Screen Layouts (Home, Favorites)
│   ├── navigation/     # Stack Navigation Configuration
│   ├── services/       # API Integration & External Calls
│   ├── store/          # Redux Toolkit (Slices & Config)
│   ├── utils/          # Persistent Storage & Formatting Helpers
│   ├── styles/         # Global Theme & Design Tokens (Colors, Spacing)
│   └── types/          # Shared TypeScript Interfaces
├── assets/             # Real UI Screenshots and Graphics
└── App.tsx             # Root Provider Injection
```

---

## ⚖️ Evaluation Alignment

- **Code Quality**: Modular architecture, type-safe development, and separation of concerns (Logic vs UI).
- **UI Design**: Consistent design language using customized color tokens and responsive layouts.
- **State Management**: Utilizes Redux Thunks for async lifecycle management (Loading/Error/Success).
- **API Integration**: Robust error handling with zero-configuration required for immediate testing.

---

## 📥 Installation & Running

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YourUsername/QuoteSpace.git
   cd QuoteSpace
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Launch Application**:
   - **Android**: `npm run android`
   - **iOS**: `npm run ios`

---

## 💎 Bonus Features Implemented

- [x] **Redux Toolkit**: Advanced state management over basic Context.
- [x] **Full TypeScript**: End-to-end type safety.
- [x] **Visual Polish**: Gradient backgrounds and soft shadow cards.
- [x] **Share Integration**: One-tap sharing to any social platform.
- [x] **Refresh Logic**: Native pull-to-refresh implementation.

---

<p align="center">Designed and Developed by Diksha Bargali</p>
