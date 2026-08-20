@echo off
cd /d "C:\Users\josue\Desktop\bootcamp Mio\springboot-bootcamp"
REM Modo estudio: recarga en caliente y SIEMPRE la ultima version del curso.
REM (antes usaba "npm run preview", que servia la carpeta dist/ VIEJA sin recompilar)
npm run dev
pause
