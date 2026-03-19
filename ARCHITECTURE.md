# 🏗️ Architecture

This document describes the architectural design of **Quranify**.

## � Project Structure

The project follows a standard Flutter structure with clear separation of concerns:

-   `lib/data/`: Contains static data files, such as `surahs.json`.
-   `lib/models/`: Defines the data models used in the app (e.g., `Surah`, `AyahPair`).
-   `lib/screens/`: Contains the UI screens:
    -   `surah_selection_screen.dart`: Screen for selecting a surah to play.
    -   `surah_screen_guess.dart`: Implementation of the "Guess the Verse" game mode.
    -   `surah_screen_finish.dart`: Implementation of the "Finish the Surah" game mode.
-   `lib/utils/`: Utility classes and helper functions (e.g., `responsive_layout.dart`).
-   `assets/`: Contains assets like fonts (`amiri_quran.ttf`, `plus_jakarta_sans.ttf`) and images.

## 🏗️ Technical Stack

-   **Flutter**: Core framework for building UI and managing app state.
-   **Flame**: Game engine used for interactive components (if applicable).

## 🔄 Data Flow

1.  **Initialization**: On app start, the home screen is loaded.
2.  **Surah Selection**: User selects a surah from the `SurahSelectionScreen`.
3.  **Game Initialization**: The selected surah data is loaded from `surahs.json`.
4.  **Gameplay**:
    -   In **Guess Mode**, random ayahs are presented, and the user must choose the correct continuation.
    -   In **Finish Mode**, the user types the missing verses.

## � Design System

Quranify uses a custom design system characterized by:
-   **Primary Colors**: Red (`#D32F2F`) and Gold/Yellow (`#FFC107`).
-   **Typography**: Plus Jakarta Sans for UI elements, Lexend for headings, and Amiri Quran for Arabic text.
-   **Responsiveness**: Uses `LayoutBuilder` and custom utility classes to ensure a seamless experience across mobile, tablet, and desktop.
