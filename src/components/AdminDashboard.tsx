import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MenuItem } from '../types';
import { calculateRiderStats, copyToClipboard, exportToCSV } from '../utils/helpers';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { orders, menuItems, riders, isAdmin, addMenuItem, updateMenuItem, deleteMenuItem, addRider, updateRider, deleteRider } = useApp();
  
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [showAddRider, setShowAddRider] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', price: '', category: '' });
  const [newRider, setNewRider] = useState({ name: '', phone: '', password: '' });

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Access Denied</h2>
          <p className="text-gray-600 mb-6">Please login as admin to access this page</p>
          <button
            onClick={() => navigate('/login')}
            className="bg-[#00AB66] hover:bg-[#008F56] text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const handleAddMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    const item: MenuItem = {
      id: Date.now().toString(),
      name: newItem.name,
      price: parseFloat(newItem.price),
      category: newItem.category,
      available: true,
    };
    addMenuItem(item);
    setNewItem({ name: '', price: '', category: '' });
    setShowAddMenu(false);
    alert('✅ Menu item added successfully!');
  };

  const handleAddRider = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newRider.password || newRider.password.length < 4) {
      alert('Please enter a password with at least 4 characters');
      return;
    }
    
    const riderId = 'R' + String(Date.now()).slice(-6);
    const rider = {
      id: riderId,
      name: newRider.name,
      phone: newRider.phone,
      password: newRider.password,
      available: true,
    };
    addRider(rider);
    
    // Show credentials
    alert(`✅ Rider added successfully!\n\n📋 Rider Credentials:\nRider ID: ${riderId}\nPassword: ${newRider.password}\n\n⚠️ Please share these credentials with the rider securely.`);
    
    setNewRider({ name: '', phone: '', password: '' });
    setShowAddRider(false);
  };

  const toggleItemAvailability = (id: string, available: boolean) => {
    updateMenuItem(id, { available: !available });
  };

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    active: orders.filter(o => o.status === 'accepted' || o.status === 'picked-up').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">👨‍💼 Admin Dashboard</h1>
              <p className="text-sm text-gray-600">FORDO - ফর্দ</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  exportToCSV(orders, riders, menuItems);
                  alert('✅ Data exported successfully!\nCheck your Downloads folder.');
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
              >
                📥 Export CSV
              </button>
              <button
                onClick={() => navigate('/')}
                className="text-[#00AB66] hover:text-[#008F56] font-medium"
              >
                ← Back
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-[#00AB66] to-[#008F56] rounded-lg p-4 text-white">
              <div className="text-3xl font-bold">{stats.total}</div>
              <div className="text-sm opacity-90">Total Orders</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg p-4 text-white">
              <div className="text-3xl font-bold">{stats.pending}</div>
              <div className="text-sm opacity-90">Pending</div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white">
              <div className="text-3xl font-bold">{stats.active}</div>
              <div className="text-sm opacity-90">Active</div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-white">
              <div className="text-3xl font-bold">{stats.delivered}</div>
              <div className="text-sm opacity-90">Delivered</div>
            </div>
          </div>

          {/* Top Performers Leaderboard */}
          <div className="mb-8 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              🏆 Top Performers - This Month
              <span className="text-sm font-normal text-gray-600">(Rider of the Month)</span>
            </h2>
            <div className="space-y-3">
              {riders
                .map(rider => ({
                  ...rider,
                  stats: calculateRiderStats(orders, rider.id, 'monthly')
                }))
                .sort((a, b) => b.stats.totalDeliveries - a.stats.totalDeliveries)
                .slice(0, 5)
                .map((rider, index) => (
                  <div 
                    key={rider.id} 
                    className={`flex items-center justify-between p-4 rounded-lg ${
                      index === 0 
                        ? 'bg-gradient-to-r from-yellow-200 to-yellow-300 border-2 border-yellow-400' 
                        : index === 1
                        ? 'bg-gradient-to-r from-gray-200 to-gray-300 border-2 border-gray-400'
                        : index === 2
                        ? 'bg-gradient-to-r from-orange-200 to-orange-300 border-2 border-orange-400'
                        : 'bg-white border-2 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-3xl font-bold">
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                      </div>
                      <div>
                        <div className="font-bold text-gray-800 text-lg">{rider.name}</div>
                        <div className="text-sm text-gray-600">ID: {rider.id} | {rider.phone}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-800">{rider.stats.totalDeliveries}</div>
                      <div className="text-xs text-gray-600">Deliveries</div>
                      <div className="text-lg font-bold text-green-600 mt-1">৳{rider.stats.totalCommission}</div>
                      <div className="text-xs text-gray-600">Earned</div>
                    </div>
                  </div>
                ))
              }
              {riders.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No riders yet. Add riders to see leaderboard.
                </div>
              )}
            </div>
          </div>

          {/* Delivery Reports - Daily/Weekly/Monthly */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">📊 Delivery Reports by Rider</h2>
            <div className="space-y-4">
              {riders.map(rider => {
                const daily = calculateRiderStats(orders, rider.id, 'daily');
                const weekly = calculateRiderStats(orders, rider.id, 'weekly');
                const monthly = calculateRiderStats(orders, rider.id, 'monthly');

                return (
                  <div key={rider.id} className="bg-white border-2 border-gray-200 rounded-lg p-6">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">
                          🏍️ {rider.name}
                        </h3>
                        <div className="text-sm text-gray-600">ID: {rider.id} | {rider.phone}</div>
                      </div>
                      <button
                        onClick={async () => {
                          const report = `${rider.name} - Delivery Report\n\nDaily: ${daily.totalDeliveries} deliveries, ৳${daily.totalCommission}\nWeekly: ${weekly.totalDeliveries} deliveries, ৳${weekly.totalCommission}\nMonthly: ${monthly.totalDeliveries} deliveries, ৳${monthly.totalCommission}`;
                          const success = await copyToClipboard(report);
                          if (success) alert('📋 Report copied to clipboard!');
                        }}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold"
                      >
                        📋 Copy Report
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      {/* Daily */}
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border-2 border-blue-200">
                        <div className="text-sm font-semibold text-blue-600 mb-2">📅 Today</div>
                        <div className="text-3xl font-bold text-blue-700 mb-1">
                          {daily.totalDeliveries}
                        </div>
                        <div className="text-xs text-blue-600 mb-2">Deliveries</div>
                        <div className="border-t-2 border-blue-200 pt-2">
                          <div className="text-xs text-gray-600">Revenue</div>
                          <div className="text-lg font-bold text-gray-800">৳{daily.totalRevenue}</div>
                        </div>
                        <div className="mt-1">
                          <div className="text-xs text-gray-600">Commission</div>
                          <div className="text-lg font-bold text-green-600">৳{daily.totalCommission}</div>
                        </div>
                      </div>

                      {/* Weekly */}
                      <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border-2 border-purple-200">
                        <div className="text-sm font-semibold text-purple-600 mb-2">📅 This Week</div>
                        <div className="text-3xl font-bold text-purple-700 mb-1">
                          {weekly.totalDeliveries}
                        </div>
                        <div className="text-xs text-purple-600 mb-2">Deliveries</div>
                        <div className="border-t-2 border-purple-200 pt-2">
                          <div className="text-xs text-gray-600">Revenue</div>
                          <div className="text-lg font-bold text-gray-800">৳{weekly.totalRevenue}</div>
                        </div>
                        <div className="mt-1">
                          <div className="text-xs text-gray-600">Commission</div>
                          <div className="text-lg font-bold text-green-600">৳{weekly.totalCommission}</div>
                        </div>
                      </div>

                      {/* Monthly */}
                      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border-2 border-green-200">
                        <div className="text-sm font-semibold text-green-600 mb-2">📅 This Month</div>
                        <div className="text-3xl font-bold text-green-700 mb-1">
                          {monthly.totalDeliveries}
                        </div>
                        <div className="text-xs text-green-600 mb-2">Deliveries</div>
                        <div className="border-t-2 border-green-200 pt-2">
                          <div className="text-xs text-gray-600">Revenue</div>
                          <div className="text-lg font-bold text-gray-800">৳{monthly.totalRevenue}</div>
                        </div>
                        <div className="mt-1">
                          <div className="text-xs text-gray-600">Commission</div>
                          <div className="text-lg font-bold text-green-600">৳{monthly.totalCommission}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {riders.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No riders yet. Add riders to see delivery reports.
                </div>
              )}
            </div>
          </div>

          {/* Menu Management */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">🍽️ Menu Items</h2>
              <button
                onClick={() => setShowAddMenu(!showAddMenu)}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                + Add Item
              </button>
            </div>

            {showAddMenu && (
              <form onSubmit={handleAddMenuItem} className="bg-green-50 rounded-lg p-4 mb-4">
                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <input
                    type="text"
                    value={newItem.name}
                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                    placeholder="Item Name"
                    required
                    className="px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <input
                    type="number"
                    value={newItem.price}
                    onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                    placeholder="Price (৳)"
                    required
                    step="0.01"
                    className="px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={newItem.category}
                    onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                    placeholder="Category"
                    required
                    className="px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition"
                  >
                    Add Item
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddMenu(false)}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-2 px-6 rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.map(item => (
                <div key={item.id} className={`border-2 rounded-lg p-4 ${
                  item.available ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'
                }`}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <div className="font-bold text-gray-800">{item.name}</div>
                      <div className="text-sm text-gray-600">{item.category}</div>
                      <div className="text-lg font-bold text-green-600">৳{item.price}</div>
                    </div>
                    <button
                      onClick={() => toggleItemAvailability(item.id, item.available)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.available 
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-400 text-white'
                      }`}
                    >
                      {item.available ? 'Available' : 'Unavailable'}
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm('Delete this item?')) deleteMenuItem(item.id);
                    }}
                    className="text-red-600 hover:text-red-800 text-sm font-semibold"
                  >
                    🗑️ Delete
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Rider Management */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">🏍️ Riders</h2>
              <button
                onClick={() => setShowAddRider(!showAddRider)}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                + Add Rider
              </button>
            </div>

            {showAddRider && (
              <form onSubmit={handleAddRider} className="bg-blue-50 rounded-lg p-4 mb-4">
                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <input
                    type="text"
                    value={newRider.name}
                    onChange={(e) => setNewRider({ ...newRider, name: e.target.value })}
                    placeholder="Rider Name"
                    required
                    className="px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <input
                    type="tel"
                    value={newRider.phone}
                    onChange={(e) => setNewRider({ ...newRider, phone: e.target.value })}
                    placeholder="Phone Number"
                    required
                    className="px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={newRider.password}
                    onChange={(e) => setNewRider({ ...newRider, password: e.target.value })}
                    placeholder="Set Password"
                    required
                    minLength={4}
                    className="px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  💡 Tip: Use a simple password the rider can remember (min. 4 characters)
                </p>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
                  >
                    Add Rider
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddRider(false)}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-2 px-6 rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {riders.map(rider => (
                <div key={rider.id} className="border-2 border-blue-200 bg-blue-50 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <div className="font-bold text-gray-800 text-lg">🏍️ {rider.name}</div>
                      <div className="text-sm text-gray-600">{rider.phone}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="text-xs font-mono bg-white px-2 py-1 rounded border">
                          ID: {rider.id}
                        </div>
                        <button
                          onClick={async () => {
                            const success = await copyToClipboard(rider.id);
                            if (success) alert('📋 Rider ID copied!');
                          }}
                          className="text-xs bg-[#00AB66] hover:bg-[#008F56] text-white px-2 py-1 rounded"
                          title="Copy Rider ID"
                        >
                          📋
                        </button>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          const newName = prompt('Edit Rider Name:', rider.name);
                          const newPhone = prompt('Edit Phone Number:', rider.phone);
                          const newPassword = prompt('Edit Password (leave empty to keep current):', '');
                          
                          if (newName || newPhone || newPassword) {
                            const updates: any = {};
                            if (newName && newName !== rider.name) updates.name = newName;
                            if (newPhone && newPhone !== rider.phone) updates.phone = newPhone;
                            if (newPassword) updates.password = newPassword;
                            
                            updateRider(rider.id, updates);
                            alert('✅ Rider information updated successfully!');
                          }
                        }}
                        className="text-blue-600 hover:text-blue-800 text-sm font-bold"
                        title="Edit Rider"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`⚠️ Delete rider ${rider.name}?\n\nThis will permanently remove:\n- Rider ID: ${rider.id}\n- Name: ${rider.name}\n- Phone: ${rider.phone}\n\nThis action CANNOT be undone!`)) {
                            deleteRider(rider.id);
                            alert(`✅ Rider ${rider.name} has been deleted successfully.`);
                          }
                        }}
                        className="text-red-600 hover:text-red-800 text-sm font-bold"
                        title="Delete Rider"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      rider.available 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-400 text-white'
                    }`}>
                      {rider.available ? 'Available' : 'Busy'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All Orders */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">📋 All Orders</h2>
            <div className="space-y-4">
              {orders.slice(0, 10).map(order => (
                <div key={order.id} className="border rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="font-bold text-gray-800">#{order.id} - {order.customerName}</div>
                      <div className="text-sm text-gray-600">{order.customerPhone}</div>
                      <div className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleString()}</div>
                    </div>
                    <div className="text-sm">
                      <div className="font-semibold text-gray-700">Pickup:</div>
                      <div className="text-gray-600">{order.pickupLocation.address.substring(0, 30)}...</div>
                    </div>
                    <div className="text-sm">
                      <div className="font-semibold text-gray-700">Delivery:</div>
                      <div className="text-gray-600">{order.deliveryLocation.address.substring(0, 30)}...</div>
                    </div>
                    <div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === 'delivered' ? 'bg-green-500 text-white' :
                        order.status === 'pending' ? 'bg-yellow-500 text-white' :
                        order.status === 'accepted' || order.status === 'picked-up' ? 'bg-blue-500 text-white' :
                        'bg-red-500 text-white'
                      }`}>
                        {order.status.toUpperCase()}
                      </span>
                    </div>
                    <button
                      onClick={() => navigate('/track/' + order.id)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
                    >
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
