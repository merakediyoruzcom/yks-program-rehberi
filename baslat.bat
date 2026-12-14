@echo off
chcp 65001 > nul
title Rehberlik Servisi - YKS Program Sayfasi Onizleme
echo ========================================================
echo   Rehberlik Servisi - YKS Calisma Programi Web Sayfasi
echo ========================================================
echo.
echo Web sayfasi tarayicinizda aciliyor...
start "" "%~dp0index.html"
