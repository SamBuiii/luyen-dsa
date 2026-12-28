@echo off
chcp 65001 >nul
title Luyen DSA - dong cua so nay de tat web
cd /d "%~dp0"
node server.mjs --open
pause
