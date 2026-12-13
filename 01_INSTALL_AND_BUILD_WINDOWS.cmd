@echo off
cd /d "%~dp0"
echo === PULSE / Initial checks ===
where node >nul 2>nul || (echo Install Node.js LTS from https://nodejs.org/ && pause && exit /b 1)
call npm install || (echo npm install failed && pause && exit /b 1)
call npm run typecheck || (echo TypeScript check failed && pause && exit /b 1)
call npm run build || (echo Next.js production build failed && pause && exit /b 1)
echo SUCCESS - project checked and built.
pause
