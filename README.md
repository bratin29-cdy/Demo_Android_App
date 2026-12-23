# helloworld

A modular React Native counter app for Android with reusable components for the
screen, button, stats, and history sections.

## What the app does

- Shows the current count with a styled dashboard layout
- Increments and decrements the value using a configurable step
- Prevents the count from dropping below zero
- Lets you raise or lower the step size between 1 and 10
- Keeps a short history of recent counter values

## Windows setup

Use Node.js 24 with npm, JDK 17, and Android Studio. In SDK Manager install
Android SDK Platform 37, Build-Tools 37.0.0, Platform-Tools, Android Emulator,
NDK 28.2.13676358 and CMake 3.22.1. Set `JAVA_HOME` to the JDK and
`ANDROID_HOME` to the SDK. Add the SDK's `platform-tools` and `emulator`
directories to PATH.

From the repository root in PowerShell, install the locked dependencies once.

```powershell
npm.cmd ci
npm.cmd run typecheck
emulator.exe -list-avds
adb.exe devices
```

If no emulator is running, start one in Android Studio Device Manager or use
the following command to start the first available AVD.

```powershell
Start-Process emulator.exe -ArgumentList '-avd',(emulator.exe -list-avds | Select-Object -First 1)
```

Wait for Android to boot and check that `adb.exe devices` shows one emulator
with status `device`.

## Run and edit

In one PowerShell terminal, start Metro and leave it running. Skip this step
if this project's Metro is already running on port 8082.

```powershell
npm.cmd start
```

In a second terminal at the repository root, build, install and open the
debug app for the connected emulator's architecture.

```powershell
npm.cmd run android
```

Edit `components/CounterScreen.tsx`, `components/CounterButton.tsx`, or
`components/CounterStat.tsx` and save. Fast Refresh should show the change.
If needed, open the developer menu with `adb.exe shell input keyevent 82` and
enable Fast Refresh. Rebuild after native changes.

To reopen an installed build after restarting the emulator, keep Metro
running and run the following commands.

```powershell
adb.exe reverse tcp:8082 tcp:8082
adb.exe shell am start -n com.helloworld/.MainActivity
```

## Android end-to-end test

With Metro running on port 8082 and the debug app installed on one unlocked
emulator, run this command from the repository root.

```powershell
npm.cmd run test:android
```

The test restarts the app, waits up to 45 seconds for the `heading` element
in Android's UI hierarchy, and checks that its text is exactly `Counter Studio`.
It uses Node's built-in test runner and Android UI Automator via ADB.
No additional packages are needed.

## Build only

For the x86_64 emulator, build the debug APK without installing it.

```powershell
.\android\gradlew.bat -p android :app:assembleDebug -PreactNativeArchitectures=x86_64 -PreactNativeDevServerPort=8082
```

The output is `android/app/build/outputs/apk/debug/app-debug.apk`. The
template debug keystore is for local development only.
