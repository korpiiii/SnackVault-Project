HARVY'S SNACKU SHOP - Installation Guide
========================================

REQUIREMENTS:
-------------
- PHP 7.0 or higher
- Web server (Apache, Nginx, or PHP built-in server)

HOW TO RUN:
-----------

Option 1: Using PHP Built-in Server (Easiest)
----------------------------------------------
1. Open terminal/command prompt
2. Navigate to the unzipped folder
3. Run: php -S localhost:8000
4. Open browser and go to: http://localhost:8000

Option 2: Using XAMPP/WAMP/MAMP
--------------------------------
1. Copy the unzipped folder to your web server directory:
   - XAMPP: htdocs folder
   - WAMP: www folder
   - MAMP: htdocs folder
2. Open browser and go to: http://localhost/harvys-snacku-shop

FOLDER STRUCTURE:
-----------------
- index.html          : Landing page
- shop.html           : Main transaction page
- api.php             : Backend API for processing transactions
- landing-style.css   : Landing page styles
- shop-style.css      : Shop page styles
- shop-script.js      : Frontend JavaScript logic
- attached_assets/    : Product images folder
- replit.md           : Project documentation

FEATURES:
---------
- Transaction processing with PHP API
- Real-time payment validation
- Change calculation
- Transaction history tracking
- Dashboard with statistics
- Responsive design (mobile & desktop)

PRODUCT PRICES:
---------------
- Pompoms: ₱5.00
- Chickadees: ₱25.00
- Cheez Balls: ₱100.00

NOTES:
------
- All transaction data is stored in browser localStorage
- No database required for this version
- Works on any modern web browser

© 2025 Harvy's Snacku Shop
