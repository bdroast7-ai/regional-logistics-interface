# 🔐 Default Login Credentials - FORDO

## 👨‍💼 Admin Login

**Access:** Admin Panel (Full Control)

```
Username: admin
Password: admin123
```

**Permissions:**
- Add/Edit/Delete menu items
- Add/Manage riders
- View all orders
- View statistics

**Security Note:** Change this password after first login!

---

## 🏍️ Rider Login

**Access:** Rider Dashboard

### Rider 1
```
Rider ID: R001
Password: rider123
Name: Rider 1
Phone: 01700000001
```

### Rider 2
```
Rider ID: R002
Password: rider123
Name: Rider 2
Phone: 01700000002
```

**Permissions:**
- View pending orders
- Accept/Reject orders
- Update order status
- View assigned orders only

**Note:** When you add new riders through admin panel, a unique Rider ID and password will be auto-generated.

---

## 👤 Customer Access

**Access:** Place Order & Track Order

**No Login Required!**

Customers get:
- Automatic Guest ID when placing order
- Unique Order ID for tracking
- No password needed

Example Guest ID: `GUEST-1234567890`
Example Order ID: `1234567890`

---

## 🔄 How to Change Passwords

### Change Admin Password

1. Open the app in browser
2. Press F12 (Developer Tools)
3. Go to "Console" tab
4. Paste this code (replace YOUR_NEW_PASSWORD):

```javascript
localStorage.setItem('adminCredentials', JSON.stringify({
  username: 'admin',
  password: 'YOUR_NEW_PASSWORD'
}));
```

5. Press Enter
6. Refresh the page
7. Login with new password

### Set Rider Password

Admin can:
1. Login to admin panel
2. Click "+ Add Rider"
3. Enter rider name, phone, and **set a custom password**
4. The system will generate a unique Rider ID
5. Share both the Rider ID and password with the rider

**Note:** Password must be at least 4 characters long.

### Change Admin Username

Same as password, but change both:

```javascript
localStorage.setItem('adminCredentials', JSON.stringify({
  username: 'YOUR_NEW_USERNAME',
  password: 'YOUR_NEW_PASSWORD'
}));
```

---

## 📋 Quick Reference Card

Print this and keep it safe:

```
═══════════════════════════════════════════
  FORDO - ফর্দ | LOGIN CREDENTIALS
═══════════════════════════════════════════

ADMIN:
  Username: admin
  Password: admin123

RIDER 1:
  ID: R001
  Password: rider123

RIDER 2:
  ID: R002
  Password: rider123

CUSTOMER:
  No login needed!
  Just place order and get Order ID

═══════════════════════════════════════════
  ⚠️ KEEP THIS INFORMATION SECURE
  Change passwords after first use!
═══════════════════════════════════════════
```

---

## 🔒 Security Best Practices

1. **Change Default Passwords**: Immediately after setup
2. **Don't Share Admin Access**: Only owner should have it
3. **Unique Rider Passwords**: Give each rider different password
4. **Backup Credentials**: Save them in a safe place
5. **Regular Updates**: Change passwords monthly
6. **Logout After Use**: Always logout from admin/rider panel

---

## 💡 Tips

- **For Admin**: Memorize or securely save your password
- **For Riders**: Save your Rider ID and password in your phone notes
- **For Customers**: Save Order IDs to track deliveries
- **Backup**: Keep a backup of all credentials offline

---

**FORDO - ফর্দ** | Secure & Simple Delivery Management 💚
