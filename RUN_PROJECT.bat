@echo off
echo ========================================
echo    Yatri AI Project - Hotel Enhancement
echo ========================================
echo.

echo Installing required dependencies...
npm install @googlemaps/markerclusterer

echo.
echo Starting the development server...
echo.
echo The application will open in your browser at:
echo http://localhost:3000
echo.
echo Navigate to the Hotels page to test the OpenStreetMap integration.
echo.

npm start

pause