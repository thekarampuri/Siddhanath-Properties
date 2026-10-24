@echo off
echo ==============================================
echo  Siddhanath Properties — Vite React Dev Server
echo ==============================================
echo.
if not exist node_modules (
  echo Installing dependencies: React, Framer Motion, Vite...
  npm install
  echo.
)
echo Starting dev server...
npm run dev
