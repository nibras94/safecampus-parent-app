# SafeCampus Parent App (Flutter)

This is the complete Flutter source code for the SafeCampus Parent application.

## Setup Instructions

1.  **Create a new Flutter Project:**
    Open your terminal and run:
    ```bash
    flutter create safe_campus_parent
    cd safe_campus_parent
    ```

2.  **Add Dependencies:**
    Copy the contents of the provided `pubspec.yaml` into your project's `pubspec.yaml` file.
    Then run:
    ```bash
    flutter pub get
    ```

3.  **Copy Code:**
    *   Replace `lib/main.dart` with the provided code.
    *   Create a folder `lib/screens` and add `login_screen.dart` and `dashboard_screen.dart`.

4.  **Run:**
    Connect your Android/iOS device and run:
    ```bash
    flutter run
    ```

## Configuration

*   **Supabase:** The project is pre-configured with the provided Supabase URL and Anon Key in `lib/main.dart`.
*   **Notifications:** The app listens to the `notifications` table in real-time using the entered Student ID.
*   **Permissions:** Notification permissions are requested automatically upon login and app start (required for Android 13+).
