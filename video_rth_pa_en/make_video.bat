@echo off
chcp 65001 >nul
python -I "%USERPROFILE%\.agents\skills\audio-image-subtitle-video\scripts\make_video.py" "%~dp0." %*
pause
