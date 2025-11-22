@echo off
echo Clearing React Native / Expo cache...
echo.

echo 1. Clearing Metro bundler cache...
rd /s /q node_modules\.cache 2>nul
rd /s /q .expo 2>nul

echo 2. Clearing watchman cache...
watchman watch-del-all 2>nul

echo 3. Clearing npm cache...
npm cache clean --force

echo 4. Clearing temp files...
rd /s /q %TEMP%\metro-* 2>nul
rd /s /q %TEMP%\haste-map-* 2>nul
rd /s /q %TEMP%\react-* 2>nul

echo.
echo ✅ Cache cleared!
echo.
echo Now run: npm start -- --clear
echo.
pause
