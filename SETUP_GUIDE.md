# 🚀 FORDO - ফর্দ | Quick Setup Guide

## 📋 First Time Setup

### Step 1: Open the Application
Simply open `dist/index.html` in any modern web browser (Chrome, Firefox, Edge, Safari)

### Step 2: Admin Setup
1. Click "Admin Login" on the home page
2. Login with default credentials:
   - Username: `admin`
   - Password: `admin123`
3. You'll see the admin dashboard

### Step 3: Add Menu Items (Optional)
If you want to offer food delivery:
1. In Admin Dashboard, click "+ Add Item"
2. Enter item name, price (in Taka), and category
3. Click "Add Item"
4. Repeat for all menu items
5. Toggle availability on/off as needed

### Step 4: Add Riders
1. In Admin Dashboard, scroll to "Riders" section
2. Click "+ Add Rider"
3. Enter rider name, phone number, and **set a password** for the rider
4. Click "Add Rider"
5. **Important**: Copy the Rider ID and Password shown in the alert
6. Share these credentials with your rider via WhatsApp or phone

Example:
```
Rider ID: R123456
Password: karim2024  (you set this!)
```

💡 **Tip:** Use simple passwords that riders can remember, like their name + year (e.g., "rahim2024")

### Step 5: Share with Riders
Send each rider:
1. The `dist/index.html` file OR the hosted URL
2. Their Rider ID
3. Their Password
4. Instructions to click "Rider Login" on home page

### Step 6: Share with Customers
Share with customers:
1. The `dist/index.html` file OR the hosted URL
2. Instructions to click "Place an Order"
3. They can track orders using their Order ID

## 🔐 Security Tips

### Change Admin Password
1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Type:
```javascript
localStorage.setItem('adminCredentials', JSON.stringify({username: 'admin', password: 'YOUR_NEW_PASSWORD'}))
```
4. Press Enter
5. Refresh the page

### Change Rider Password
Riders cannot change their own password. Admin needs to:
1. Note down the rider's current details
2. Remove the rider from the system
3. Add them again (this generates a new password)
4. Share the new credentials

## 📱 Free Hosting Options

### Option 1: GitHub Pages (Recommended)
1. Create a GitHub account (free)
2. Create a new repository
3. Upload the `dist/index.html` file
4. Go to Settings → Pages
5. Enable Pages
6. Share the generated URL with everyone

### Option 2: Netlify
1. Go to netlify.com
2. Drag and drop the `dist` folder
3. Get instant URL
4. Share with everyone

### Option 3: Vercel
1. Go to vercel.com
2. Import from GitHub or upload files
3. Deploy
4. Get URL

### Option 4: Local Network Sharing
If all users are on same WiFi:
1. Put `dist/index.html` in a folder
2. Use any simple HTTP server
3. Share your local IP address
4. Everyone on same WiFi can access

## 🎯 Daily Operations

### For Your Friend (Owner)
**Morning:**
- Login to admin panel
- Check pending orders
- Ensure riders are ready

**Throughout Day:**
- Monitor order statistics
- Add/remove menu items as needed
- Add new riders if needed

**Evening:**
- Review delivered orders
- Check any issues

### For Riders
**Start Shift:**
- Login with Rider ID
- Keep browser open
- Wait for orders

**When Order Comes:**
- Review order details
- Accept if can fulfill
- Go to pickup location
- Mark as "Picked Up"
- Deliver to customer
- Mark as "Delivered"

**End Shift:**
- Logout

### For Customers
**To Order:**
- Open FORDO
- Click "Place an Order"
- Fill details
- Submit
- **Save the Order ID!**

**To Track:**
- Click "Track Order"
- Enter Order ID
- See live status

## 💾 Data Backup

All data is stored in browser localStorage. To backup:

### Backup All Data
1. Open browser Developer Tools (F12)
2. Go to Console
3. Copy this code:
```javascript
const backup = {
  orders: localStorage.getItem('orders'),
  menuItems: localStorage.getItem('menuItems'),
  riders: localStorage.getItem('riders'),
  adminCredentials: localStorage.getItem('adminCredentials')
};
console.log(JSON.stringify(backup));
```
4. Copy the output and save to a text file

### Restore Data
1. Open browser Developer Tools (F12)
2. Go to Console
3. Paste your backup data:
```javascript
const backup = {/* PASTE YOUR BACKUP HERE */};
localStorage.setItem('orders', backup.orders);
localStorage.setItem('menuItems', backup.menuItems);
localStorage.setItem('riders', backup.riders);
localStorage.setItem('adminCredentials', backup.adminCredentials);
```
4. Refresh the page

## 🔧 Troubleshooting

### "Order Not Found"
- Check if Order ID is correct
- Make sure you're on the same browser/device

### "Access Denied" for Rider/Admin
- Ensure correct credentials
- Try refreshing the page
- Clear browser cache and login again

### Orders Disappeared
- Check if browser data was cleared
- Restore from backup if available
- Orders are browser-specific

### Map Not Loading
- Check internet connection
- Allow location permissions if needed
- Use text address input instead

### Can't See New Orders (Rider)
- Refresh the page
- Check if logged in
- Ensure order status is "pending"

## 📞 Support

For technical help:
1. Check this guide
2. Read the main README.md
3. Check browser console for errors (F12)

## 🎉 Tips for Success

1. **Backup Regularly**: Export data weekly
2. **Share Order IDs**: Always send Order ID to customers
3. **Test First**: Place test orders before going live
4. **Monitor**: Check admin panel regularly
5. **Update Menu**: Keep menu items current
6. **Fast Response**: Riders should accept orders quickly
7. **Clear Communication**: Include detailed instructions in orders

---

**FORDO - ফর্দ | Making delivery easy in Joypurhat** 💚
