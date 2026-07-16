# 🚀 FORDO - ফর্দ | Delivery Management System

A complete, secure, and free-to-use delivery management system designed specifically for local delivery services in Joypurhat, Bangladesh.

## ✨ Features

### 🔐 Secure Authentication System
- **Guest User IDs**: Automatic unique ID generation for each customer order
- **Rider Login**: Secure login with Rider ID and password
- **Admin Login**: Protected admin panel with credentials
- **Session Management**: Persistent login sessions using localStorage

### For Customers & Restaurants
- **📦 Place Orders**: Request delivery of anything from anywhere in Joypurhat
- **🍔 Food Ordering**: Order directly from the built-in menu
- **📍 Location Selection**: Choose pickup/delivery locations using interactive maps or text
- **⏰ Schedule Deliveries**: Set a specific time for rider to arrive
- **📱 Live Tracking**: Track your order status in real-time with accurate timestamps
- **🆔 Order ID**: Unique order ID for tracking
- **⏱️ Time Tracking**: See exactly how long ago each status was updated

### For Riders (Login Required)
- **🔐 Secure Login**: Login with unique Rider ID and password
- **🔔 Order Notifications**: Get instant alerts for new orders
- **✅ Accept/Reject**: Choose which orders to accept
- **📊 Dashboard**: Manage all active deliveries
- **⏱️ ETA Updates**: Automatic estimated time of arrival for customers
- **📍 Real-time Updates**: Mark orders as picked up or delivered
- **🚪 Logout**: Secure logout functionality

### For Admin/Owner (Login Required)
- **🔐 Admin Authentication**: Secure admin panel access
- **👨‍💼 Complete Control**: Full service management
- **🍽️ Menu Management**: Add, edit, or remove food items with availability toggle
- **🏍️ Rider Management**: Add riders with auto-generated IDs and passwords
- **📊 Statistics**: View all orders and their statuses
- **💯 Real-time Updates**: All data syncs instantly
- **📋 Order History**: Complete order tracking with timestamps

## 🎯 Perfect for Zero-Budget Startups

This web app requires **NO hosting costs**! Here's why:
- ✅ Runs entirely in the browser (client-side only)
- ✅ Uses localStorage for data persistence
- ✅ No backend server needed
- ✅ No database costs
- ✅ Can be shared as a single HTML file

## 🚀 How to Use

### Option 1: Use the Built Version (Recommended)
1. Open `dist/index.html` in any modern web browser
2. That's it! The app is fully functional
3. Share this file with customers, riders, and your team

### Option 2: Host for Free
You can host this for free on:
- **GitHub Pages**: Upload to GitHub and enable Pages
- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Deploy directly from GitHub
- **Any free static hosting service**

### Option 3: Development Mode
```bash
npm install
npm run dev
```

## 📱 User Guide

### For Customers
1. Click "Place an Order" on the home page
2. A unique Guest ID will be automatically created for you
3. Choose between:
   - **Pickup & Delivery**: Get anything delivered from any location
   - **Food Delivery**: Order from the restaurant menu
4. Fill in your details (name, phone)
5. Select pickup location (using map or text)
6. Select delivery location (using map or text)
7. Optionally schedule a pickup time
8. Add special instructions if needed
9. Submit the order and save your Order ID
10. Track your order using the Order ID anytime

### For Riders
1. Click "Rider Login" on the home page
2. Select "Rider" login type
3. Enter your Rider ID (e.g., R123456) and password
4. After successful login:
   - View all pending orders with complete details
   - Accept orders you can fulfill (rejects just hide them)
   - Your active orders appear at the top
   - Update order status:
     - Mark as "Picked Up" when you collect the item
     - Mark as "Delivered" when completed
5. Logout when done

**Default Rider Credentials for Testing:**
- Rider ID: `R001` | Password: `rider123`
- Rider ID: `R002` | Password: `rider123`

### For Admin/Owner
1. Click "Admin Login" on the home page
2. Select "Admin" login type
3. Enter admin credentials
4. After successful login:
   - **Manage Menu Items**:
     - Add new food items with name, price, and category
     - Toggle availability on/off
     - Delete items you no longer serve
   - **Manage Riders**:
     - Add new riders (auto-generates Rider ID and password)
     - Share credentials with riders
     - View all registered riders
   - **View Orders**:
     - See all orders with their statuses
     - Track business statistics
     - View detailed order information
5. Logout when done

**Default Admin Credentials:**
- Username: `admin`
- Password: `admin123`

**⚠️ Important:** After first login, change the default admin password by updating the adminCredentials in localStorage!

## 🗺️ Location Features

- **Interactive Map**: Click anywhere on the map to set location
- **Text Input**: Type address directly (e.g., "Joypurhat Sadar, Main Road")
- **GPS Coordinates**: Automatically captures lat/lng
- **Address Lookup**: Uses OpenStreetMap for reverse geocoding

## 💾 Data Storage

All data is stored locally in your browser using localStorage:
- Orders persist even after closing the browser
- Menu items are saved automatically
- Rider information is retained

**Note**: Clearing browser data will delete all information. Make sure to backup important data!

## 🔔 Notifications

- Audio notification when new orders are placed
- Real-time order status updates
- ETA calculations for customers

## 📊 Order Status Flow

1. **Pending** ⏳ - Order placed, waiting for rider (shows time since placed)
2. **Accepted** 🏍️ - Rider accepted, on the way to pickup (shows ETA + time since accepted)
3. **Picked Up** 📦 - Item collected, heading to delivery (shows time since pickup)
4. **Delivered** ✅ - Order completed successfully (shows time of delivery)

Each status change is timestamped and displayed to users in real-time!

## 🎨 Customization

You can easily customize:
- Business name (edit in HomePage.tsx)
- Contact information
- Default menu items
- Default rider list
- Colors and styling (Tailwind CSS)

## 📞 Support & Contact

For help or questions about this app:
- Check the code comments for technical details
- All components are well-documented
- Use browser developer tools for debugging

## 🌟 Features Highlights

- ✅ **No login required** - Quick and easy access
- ✅ **Mobile responsive** - Works on all devices
- ✅ **Offline capable** - Uses browser storage
- ✅ **Free forever** - No subscription or hosting fees
- ✅ **Real-time updates** - Instant notifications
- ✅ **Easy to use** - Intuitive interface
- ✅ **Bangla support** - Currency in Taka (৳)

## 🛠️ Technical Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Leaflet** - Interactive maps
- **Vite** - Build tool
- **localStorage** - Data persistence

## 📝 License

Free to use for personal and commercial purposes. Built with ❤️ for Joypurhat!

---

## 🔒 Security Features

- **No Public Admin Access**: Admin panel requires authentication
- **Rider Authentication**: Each rider has unique ID and password
- **Guest User Tracking**: Every order is linked to a unique guest ID
- **Session Persistence**: Login sessions saved in browser
- **Password Protected**: Default credentials can be changed

## 🎨 Branding

- **Brand Name**: FORDO - ফর্দ
- **Brand Color**: #00AB66 (Fresh Green)
- **Service Area**: Joypurhat, Bangladesh
- **Language Support**: English and Bangla (Bengali)

---

**FORDO - ফর্দ | Made for local businesses in Joypurhat, Bangladesh** 🇧🇩
