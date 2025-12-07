@echo off
cd /d "%~dp0"
:menu
cls
echo ==================================================
echo           Dreamers Front 网站启动工具
echo ==================================================
echo.
echo    1. 启动网站 (Start Web)
echo    2. 重启网站 (Restart Web - clears ports)
echo    3. 退出 (Exit)
echo.
echo ==================================================
set /p choice=请输入选项 (1-3): 

if "%choice%"=="1" goto start
if "%choice%"=="2" goto restart
if "%choice%"=="3" goto exit
goto menu

:start
echo.
echo 正在启动网站...
if not exist node_modules (
    echo 检测到未安装依赖，正在安装...
    call npm install
)
call npm run dev
goto menu

:restart
echo.
echo 正在停止占用端口的进程...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000') do taskkill /f /pid %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3001') do taskkill /f /pid %%a >nul 2>&1
echo 正在重新启动网站...
call npm run dev
goto menu

:exit
exit
