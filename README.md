# Counter Fixture

A single-screen React Native Community CLI app for Android. The count starts
at zero, can go negative, and lives in memory. Reset returns it to zero.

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
the following command with your AVD name. This machine uses `DemoCounter35`.

```powershell
Start-Process emulator.exe -ArgumentList '-avd','DemoCounter35'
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

Tap Increment, then change the heading in `App.tsx` and save. Fast Refresh
should show the edit and retain the count. If needed, open the developer
menu with `adb.exe shell input keyevent 82` and enable Fast Refresh.
Rebuild after native changes.

To reopen an installed build after restarting the emulator, keep Metro
running and run the following commands.

```powershell
adb.exe reverse tcp:8082 tcp:8082
adb.exe shell am start -n com.democounterfixture/.MainActivity
```

## Build only

For the x86_64 emulator, build the debug APK without installing it.

```powershell
.\android\gradlew.bat -p android :app:assembleDebug -PreactNativeArchitectures=x86_64 -PreactNativeDevServerPort=8082
```

The output is `android/app/build/outputs/apk/debug/app-debug.apk`. The
template debug keystore is for local development only.

## Automation selectors

| testID | Accessibility label |
| --- | --- |
| `heading` | Hello World |
| `counter` | Count: 0 (updates with the value) |
| `increment` | Increment |
| `decrement` | Decrement |
| `reset` | Reset |
