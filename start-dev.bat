@echo off
cd /d "%~dp0"
echo === DG Service: installing packages ===
call npm install || goto :fail
echo === Checks: TypeScript, ESLint, production build ===
call npm run check > check-log.txt 2>&1
if errorlevel 1 (echo CHECK FAILED - see check-log.txt) else (echo ALL CHECKS PASSED)
echo === Starting site at http://localhost:3000 ===
call npm run dev
goto :eof
:fail
echo npm install failed. Is Node.js installed? https://nodejs.org
pause
