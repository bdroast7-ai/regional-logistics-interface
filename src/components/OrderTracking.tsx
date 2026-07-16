import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { copyToClipboard } from '../utils/helpers';

const OrderTracking: React.FC = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { orders, cancelOrder } = useApp();
  const [currentTime, setCurrentTime] = useState(new Date());

  const order = orders.find(o => o.id === orderId);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Not Found</h2>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'accepted': return 'bg-blue-500';
      case 'picked-up': return 'bg-purple-500';
      case 'delivered': return 'bg-green-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'accepted': return '🏍️';
      case 'picked-up': return '📦';
      case 'delivered': return '✅';
      case 'cancelled': return '❌';
      default: return '📋';
    }
  };

  const calculateETA = () => {
    if (!order.estimatedPickupTime) return null;
    const eta = new Date(order.estimatedPickupTime);
    const diff = eta.getTime() - currentTime.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes <= 0) return 'Arriving soon';
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''}`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours} hour${hours > 1 ? 's' : ''}${mins > 0 ? ` ${mins} min` : ''}`;
  };

  const calculateTimeSince = (timestamp?: string) => {
    if (!timestamp) return null;
    const then = new Date(timestamp);
    const diff = currentTime.getTime() - then.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours} hour${hours > 1 ? 's' : ''}${mins > 0 ? ` ${mins} min` : ''} ago`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">📦 Track Order</h1>
              <p className="text-sm text-gray-600">FORDO - ফর্দ</p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="text-[#00AB66] hover:text-[#008F56] font-medium"
            >
              ← Back
            </button>
          </div>

          {/* Order Status */}
          <div className="mb-8">
            <div className={`${getStatusColor(order.status)} text-white rounded-lg p-6 text-center`}>
              <div className="text-6xl mb-2">{getStatusIcon(order.status)}</div>
              <div className="text-2xl font-bold capitalize">{order.status.replace('-', ' ')}</div>
              {order.status === 'pending' && (
                <div className="text-sm mt-2 opacity-90">Waiting for a rider to accept...</div>
              )}
              {order.status === 'accepted' && order.estimatedPickupTime && (
                <div className="text-sm mt-2 opacity-90">
                  Rider will arrive in approximately {calculateETA()}
                </div>
              )}
              {order.status === 'picked-up' && (
                <div className="text-sm mt-2 opacity-90">On the way to delivery location</div>
              )}
              {order.status === 'delivered' && (
                <div className="text-sm mt-2 opacity-90">Order successfully delivered!</div>
              )}
            </div>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              {['pending', 'accepted', 'picked-up', 'delivered'].map((status, idx) => (
                <div key={status} className="flex-1 flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    ['pending', 'accepted', 'picked-up', 'delivered'].indexOf(order.status) >= idx
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {idx + 1}
                  </div>
                  {idx < 3 && (
                    <div className={`flex-1 h-1 ${
                      ['pending', 'accepted', 'picked-up', 'delivered'].indexOf(order.status) > idx
                        ? 'bg-green-500'
                        : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-600 mt-2">
              <span className="w-20 text-center">Pending</span>
              <span className="w-20 text-center">Accepted</span>
              <span className="w-20 text-center">Picked Up</span>
              <span className="w-20 text-center">Delivered</span>
            </div>
          </div>

          {/* Order Details */}
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-500 mb-1">Order ID</div>
              <div className="font-bold text-gray-800">#{order.id}</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-500 mb-1">Customer</div>
              <div className="font-bold text-gray-800">{order.customerName}</div>
              <div className="text-sm text-gray-600">{order.customerPhone}</div>
            </div>

            {order.riderName && (
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Rider</div>
                <div className="font-bold text-gray-800">🏍️ {order.riderName}</div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Pickup Location</div>
                <div className="font-semibold text-gray-800">
                  📍 {order.pickupLocation.address}
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Delivery Location</div>
                <div className="font-semibold text-gray-800">
                  📍 {order.deliveryLocation.address}
                </div>
              </div>
            </div>

            {order.items && order.items.length > 0 && (
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-2">Ordered Items</div>
                {order.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between mb-1">
                    <span className="font-semibold">{item.quantity}x {item.name}</span>
                    <span className="text-green-600 font-bold">৳{item.price * item.quantity}</span>
                  </div>
                ))}
                <div className="border-t border-green-200 mt-2 pt-2 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-green-600">
                    ৳{order.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0)}
                  </span>
                </div>
              </div>
            )}

            {order.scheduledTime && (
              <div className="bg-yellow-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Scheduled Time</div>
                <div className="font-semibold text-gray-800">
                  ⏰ {new Date(order.scheduledTime).toLocaleString()}
                </div>
              </div>
            )}

            {order.instructions && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">
                  {order.type === 'delivery' ? 'Items to Pickup & Special Instructions' : 'Special Instructions'}
                </div>
                <div className="text-gray-800 whitespace-pre-line">{order.instructions}</div>
              </div>
            )}

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-500 mb-1">Order Placed</div>
              <div className="text-gray-800">{new Date(order.createdAt).toLocaleString()}</div>
              <div className="text-xs text-gray-600 mt-1">{calculateTimeSince(order.createdAt)}</div>
            </div>

            {order.acceptedAt && (
              <div className="bg-emerald-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Accepted At</div>
                <div className="text-gray-800">{new Date(order.acceptedAt).toLocaleString()}</div>
                <div className="text-xs text-gray-600 mt-1">{calculateTimeSince(order.acceptedAt)}</div>
              </div>
            )}

            {order.pickedUpAt && (
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Picked Up At</div>
                <div className="text-gray-800">{new Date(order.pickedUpAt).toLocaleString()}</div>
                <div className="text-xs text-gray-600 mt-1">{calculateTimeSince(order.pickedUpAt)}</div>
              </div>
            )}

            {order.deliveredAt && (
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Delivered At</div>
                <div className="text-gray-800">{new Date(order.deliveredAt).toLocaleString()}</div>
                <div className="text-xs text-gray-600 mt-1">{calculateTimeSince(order.deliveredAt)}</div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-6 space-y-3">
            {/* Copy Receipt Button */}
            <button
              onClick={() => {
                const receipt = `
╔════════════════════════════════════╗
   FORDO - ফর্দ | Digital Receipt
╚════════════════════════════════════╝

Order ID: ${order.id}
Date: ${new Date(order.createdAt).toLocaleString()}
Status: ${order.status.toUpperCase()}

Customer: ${order.customerName}
Phone: ${order.customerPhone}

Pickup: ${order.pickupLocation.address}
Delivery: ${order.deliveryLocation.address}

${order.items && order.items.length > 0 ? `
Items Ordered:
${order.items.map((item: any) => `  ${item.quantity}x ${item.name} - ৳${item.price * item.quantity}`).join('\n')}

Food Total: ৳${order.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0)}` : ''}
Delivery Fee: ৳${order.deliveryFee || 0}
Total Amount: ৳${order.totalAmount || 0}

Payment: ${order.paymentMethod?.toUpperCase() || 'CASH'}
${order.paymentTransactionId ? `Transaction ID: ${order.paymentTransactionId}` : ''}

${order.riderName ? `Rider: ${order.riderName}` : ''}

Thank you for using FORDO!
For support: Contact admin
                `;
                copyToClipboard(receipt.trim());
                alert('📋 Receipt copied to clipboard!\nYou can paste and share it anywhere.');
              }}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition"
            >
              📋 Copy Digital Receipt
            </button>

            {/* Cancel Order Button (only if pending) */}
            {order.status === 'pending' && (
              <button
                onClick={() => {
                  if (confirm('⚠️ Cancel this order?\n\nOrder ID: ' + order.id + '\n\nThis action cannot be undone!')) {
                    cancelOrder(order.id);
                    alert('✅ Order cancelled successfully!');
                    window.location.reload();
                  }
                }}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition"
              >
                ❌ Cancel Order
              </button>
            )}

            {/* Refresh Button */}
            <button
              onClick={() => window.location.reload()}
              className="w-full bg-[#00AB66] hover:bg-[#008F56] text-white font-semibold py-3 px-6 rounded-lg transition"
            >
              🔄 Refresh Status
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
