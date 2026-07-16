import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { openInGoogleMaps } from '../utils/helpers';

const RiderDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { orders, riders, currentRider, updateOrder } = useApp();
  
  if (!currentRider) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Access Denied</h2>
          <p className="text-gray-600 mb-6">Please login as a rider to access this page</p>
          <button
            onClick={() => navigate('/login')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }
  
  const selectedRider = currentRider;

  const pendingOrders = orders.filter(order => order.status === 'pending');
  const myAcceptedOrders = orders.filter(
    order => order.riderId === selectedRider && order.status !== 'delivered' && order.status !== 'cancelled'
  );

  const handleAcceptOrder = (orderId: string) => {
    const rider = riders.find(r => r.id === selectedRider);
    const now = new Date();
    const estimatedTime = new Date(now.getTime() + 15 * 60000); // 15 minutes from now

    updateOrder(orderId, {
      status: 'accepted',
      riderId: selectedRider,
      riderName: rider?.name,
      estimatedPickupTime: estimatedTime.toISOString(),
      acceptedAt: now.toISOString(),
    });

    alert('Order accepted! Customer will be notified.');
  };

  const handleRejectOrder = () => {
    // In a real app, this would just hide it from this rider
    alert('Order rejected');
  };

  const handleStatusUpdate = (orderId: string, newStatus: 'picked-up' | 'delivered') => {
    const updateData: any = { status: newStatus };
    if (newStatus === 'picked-up') {
      updateData.pickedUpAt = new Date().toISOString();
    } else if (newStatus === 'delivered') {
      updateData.deliveredAt = new Date().toISOString();
    }
    updateOrder(orderId, updateData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">🏍️ Rider Dashboard</h1>
              <p className="text-sm text-gray-600">FORDO - ফর্দ</p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="text-[#00AB66] hover:text-[#008F56] font-medium"
            >
              ← Back
            </button>
          </div>

          {/* Logged in Rider Info */}
          <div className="mb-6 p-4 bg-emerald-50 rounded-lg border-2 border-emerald-200">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm text-gray-600">Logged in as</div>
                <div className="font-bold text-gray-800 text-lg">
                  🏍️ {riders.find(r => r.id === selectedRider)?.name} (ID: {selectedRider})
                </div>
              </div>
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to logout?')) {
                    navigate('/');
                    window.location.reload();
                  }
                }}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold"
              >
                Logout
              </button>
            </div>
          </div>

          {/* My Active Orders */}
          {selectedRider && myAcceptedOrders.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">📦 My Active Orders</h2>
              <div className="space-y-4">
                {myAcceptedOrders.map(order => (
                  <div key={order.id} className="border-2 border-green-300 bg-green-50 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="text-sm font-semibold text-green-600 mb-1">
                          Order #{order.id}
                        </div>
                        <div className="font-bold text-gray-800 text-lg">
                          {order.customerName}
                        </div>
                        <div className="text-sm text-gray-600">{order.customerPhone}</div>
                      </div>
                      <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {order.status.toUpperCase()}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white p-3 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-xs text-gray-500">PICKUP</div>
                          <button
                            onClick={() => openInGoogleMaps(order.pickupLocation.lat, order.pickupLocation.lng)}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold"
                          >
                            🗺️ Navigate
                          </button>
                        </div>
                        <div className="text-sm font-semibold">
                          📍 {order.pickupLocation.address}
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-xs text-gray-500">DELIVERY</div>
                          <button
                            onClick={() => openInGoogleMaps(order.deliveryLocation.lat, order.deliveryLocation.lng)}
                            className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold"
                          >
                            🗺️ Navigate
                          </button>
                        </div>
                        <div className="text-sm font-semibold">
                          📍 {order.deliveryLocation.address}
                        </div>
                      </div>
                    </div>

                    {order.items && order.items.length > 0 && (
                      <div className="bg-white p-3 rounded-lg mb-4">
                        <div className="text-xs text-gray-500 mb-2">ITEMS</div>
                        {order.items.map((item: any, idx: number) => (
                          <div key={idx} className="text-sm">
                            {item.quantity}x {item.name}
                          </div>
                        ))}
                      </div>
                    )}

                    {order.instructions && (
                      <div className="bg-white p-3 rounded-lg mb-4">
                        <div className="text-xs text-gray-500 mb-1">
                          {order.type === 'delivery' ? 'ITEMS TO PICKUP & INSTRUCTIONS' : 'INSTRUCTIONS'}
                        </div>
                        <div className="text-sm whitespace-pre-line">{order.instructions}</div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      {order.status === 'accepted' && (
                        <button
                          onClick={() => handleStatusUpdate(order.id, 'picked-up')}
                          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition"
                        >
                          ✓ Mark as Picked Up
                        </button>
                      )}
                      {order.status === 'picked-up' && (
                        <button
                          onClick={() => handleStatusUpdate(order.id, 'delivered')}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition"
                        >
                          ✓ Mark as Delivered
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pending Orders */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              🔔 New Orders ({pendingOrders.length})
            </h2>
            {pendingOrders.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <div className="text-6xl mb-4">📭</div>
                <div className="text-xl">No pending orders</div>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingOrders.map(order => (
                  <div key={order.id} className="border-2 border-blue-200 rounded-lg p-4 hover:border-blue-400 transition">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">
                          {new Date(order.createdAt).toLocaleString()}
                        </div>
                        <div className="font-bold text-gray-800 text-lg">
                          {order.customerName}
                        </div>
                        <div className="text-sm text-gray-600">{order.customerPhone}</div>
                        <div className="mt-1">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            order.type === 'food' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {order.type === 'food' ? '🍔 Food Order' : '📦 Delivery'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-xs text-gray-500">PICKUP</div>
                          <button
                            onClick={() => openInGoogleMaps(order.pickupLocation.lat, order.pickupLocation.lng)}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold"
                          >
                            🗺️ Navigate
                          </button>
                        </div>
                        <div className="text-sm font-semibold">
                          📍 {order.pickupLocation.address}
                        </div>
                      </div>
                      <div className="bg-purple-50 p-3 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-xs text-gray-500">DELIVERY</div>
                          <button
                            onClick={() => openInGoogleMaps(order.deliveryLocation.lat, order.deliveryLocation.lng)}
                            className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold"
                          >
                            🗺️ Navigate
                          </button>
                        </div>
                        <div className="text-sm font-semibold">
                          📍 {order.deliveryLocation.address}
                        </div>
                      </div>
                    </div>

                    {order.items && order.items.length > 0 && (
                      <div className="bg-green-50 p-3 rounded-lg mb-4">
                        <div className="text-xs text-gray-500 mb-2">ITEMS TO COLLECT</div>
                        {order.items.map((item: any, idx: number) => (
                          <div key={idx} className="text-sm font-semibold">
                            {item.quantity}x {item.name} - ৳{item.price}
                          </div>
                        ))}
                        <div className="border-t mt-2 pt-2 font-bold">
                          Total: ৳{order.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0)}
                        </div>
                      </div>
                    )}

                    {order.scheduledTime && (
                      <div className="bg-yellow-50 p-3 rounded-lg mb-4">
                        <div className="text-xs text-gray-500 mb-1">SCHEDULED FOR</div>
                        <div className="text-sm font-semibold">
                          ⏰ {new Date(order.scheduledTime).toLocaleString()}
                        </div>
                      </div>
                    )}

                    {order.instructions && (
                      <div className="bg-gray-50 p-3 rounded-lg mb-4">
                        <div className="text-xs text-gray-500 mb-1">
                          {order.type === 'delivery' ? 'ITEMS TO PICKUP & INSTRUCTIONS' : 'INSTRUCTIONS'}
                        </div>
                        <div className="text-sm whitespace-pre-line">{order.instructions}</div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAcceptOrder(order.id)}
                        disabled={!selectedRider}
                        className={`flex-1 font-semibold py-2 px-4 rounded-lg transition ${
                          selectedRider
                            ? 'bg-green-500 hover:bg-green-600 text-white'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        ✓ Accept Order
                      </button>
                      <button
                        onClick={() => handleRejectOrder()}
                        className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition"
                      >
                        ✗ Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiderDashboard;
