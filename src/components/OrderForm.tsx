import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import MapPicker from './MapPicker';
import { Location, Order } from '../types';
import {
  formatPhoneNumber,
  validateBangladeshiPhone,
  getCurrentLocation,
  getAddressFromCoords,
  calculateDeliveryFee,
  copyToClipboard,
} from '../utils/helpers';

const OrderForm: React.FC = () => {
  const navigate = useNavigate();
  const { addOrder, menuItems, createGuestUser } = useApp();
  const [orderType, setOrderType] = useState<'delivery' | 'food'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'bkash' | 'nagad' | 'rocket'>('cash');
  const [transactionId, setTransactionId] = useState('');
  const [loadingGPS, setLoadingGPS] = useState(false);
  const [pickupLocation, setPickupLocation] = useState<Location | null>(null);
  const [deliveryLocation, setDeliveryLocation] = useState<Location | null>(null);
  const [pickupAddress, setPickupAddress] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [useMapForPickup, setUseMapForPickup] = useState(false);
  const [useMapForDelivery, setUseMapForDelivery] = useState(false);
  const [scheduledTime, setScheduledTime] = useState('');
  const [instructions, setInstructions] = useState('');
  const [itemsToPickup, setItemsToPickup] = useState('');
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: number }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!customerName || !customerPhone) {
      alert('Please enter your name and phone number');
      return;
    }

    if (orderType === 'delivery' && !itemsToPickup.trim()) {
      alert('Please specify what items the rider should pick up');
      return;
    }

    if (!useMapForPickup && !pickupAddress.trim()) {
      alert('Please enter pickup location');
      return;
    }

    if (!useMapForDelivery && !deliveryAddress.trim()) {
      alert('Please enter delivery location');
      return;
    }

    if (orderType === 'food') {
      const hasItems = Object.values(selectedItems).some(qty => qty > 0);
      if (!hasItems) {
        alert('Please select at least one item from the menu');
        return;
      }
    }

    const finalPickupLocation = useMapForPickup && pickupLocation
      ? pickupLocation
      : { lat: 25.0961, lng: 89.0240, address: pickupAddress };

    const finalDeliveryLocation = useMapForDelivery && deliveryLocation
      ? deliveryLocation
      : { lat: 25.0961, lng: 89.0240, address: deliveryAddress };

    const orderedItems = orderType === 'food'
      ? menuItems.filter(item => selectedItems[item.id] > 0).map(item => ({
          ...item,
          quantity: selectedItems[item.id],
        }))
      : undefined;

    // Create guest user
    const guestUser = createGuestUser(customerName, customerPhone);

    // Combine instructions with items to pickup
    const finalInstructions = orderType === 'delivery' 
      ? `Items to pickup: ${itemsToPickup}${instructions ? '\n\nAdditional notes: ' + instructions : ''}`
      : instructions;

    // Calculate fees
    const itemsTotal = orderType === 'food' ? totalPrice : 0;
    const deliveryFee = calculateDeliveryFee(
      finalPickupLocation.lat,
      finalPickupLocation.lng,
      finalDeliveryLocation.lat,
      finalDeliveryLocation.lng
    );
    const total = itemsTotal + deliveryFee;
    const commission = Math.round(deliveryFee * 0.7); // 70% to rider

    const newOrder: Order = {
      id: Date.now().toString(),
      type: orderType,
      customerName,
      customerPhone,
      customerId: guestUser.id,
      pickupLocation: finalPickupLocation,
      deliveryLocation: finalDeliveryLocation,
      scheduledTime: scheduledTime || undefined,
      items: orderedItems as any,
      instructions: finalInstructions,
      status: 'pending',
      createdAt: new Date().toISOString(),
      paymentMethod,
      paymentTransactionId: transactionId || undefined,
      totalAmount: total,
      deliveryFee,
      riderCommission: commission,
    };

    addOrder(newOrder);
    alert(`✅ Order placed successfully!\n\n📋 Your Order ID: ${newOrder.id}\n\nPlease save this Order ID to track your delivery.\n\nA rider will accept your request soon.`);
    navigate('/track/' + newOrder.id);
  };

  const handleItemQuantityChange = (itemId: string, quantity: number) => {
    setSelectedItems(prev => ({
      ...prev,
      [itemId]: Math.max(0, quantity),
    }));
  };

  const totalPrice = menuItems.reduce((sum, item) => {
    return sum + (item.price * (selectedItems[item.id] || 0));
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">📦 Place Order</h1>
              <p className="text-sm text-gray-600">FORDO - ফর্দ</p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="text-[#00AB66] hover:text-[#008F56] font-medium"
            >
              ← Back
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Order Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Order Type
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setOrderType('delivery')}
                  className={`p-4 rounded-lg border-2 transition ${
                    orderType === 'delivery'
                      ? 'border-[#00AB66] bg-emerald-50 text-[#008F56]'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="text-2xl mb-2">🚚</div>
                  <div className="font-semibold">Pickup & Delivery</div>
                  <div className="text-xs text-gray-600">Get anything delivered</div>
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType('food')}
                  className={`p-4 rounded-lg border-2 transition ${
                    orderType === 'food'
                      ? 'border-[#00AB66] bg-emerald-50 text-[#008F56]'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="text-2xl mb-2">🍔</div>
                  <div className="font-semibold">Food Delivery</div>
                  <div className="text-xs text-gray-600">Order from our menu</div>
                </button>
              </div>
            </div>

            {/* Customer Details */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number * (Must be 11 digits)
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(formatPhoneNumber(e.target.value))}
                  required
                  maxLength={12}
                  pattern="[0-9]{5}-[0-9]{6}"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AB66] focus:border-transparent"
                  placeholder="01XXX-XXXXXX"
                />
                {customerPhone && !validateBangladeshiPhone(customerPhone) && (
                  <p className="text-xs text-red-600 mt-1">
                    ⚠️ Invalid phone number. Must be 11 digits starting with 01
                  </p>
                )}
              </div>
            </div>

            {/* Food Menu (only for food orders) */}
            {orderType === 'food' && (
              <div className="border-2 border-green-200 rounded-lg p-4 bg-green-50">
                <h3 className="text-lg font-bold text-gray-800 mb-4">🍽️ Select Items</h3>
                <div className="space-y-3">
                  {menuItems.filter(item => item.available).map(item => (
                    <div key={item.id} className="flex items-center justify-between bg-white p-3 rounded-lg">
                      <div className="flex-1">
                        <div className="font-semibold text-gray-800">{item.name}</div>
                        <div className="text-sm text-gray-600">{item.category}</div>
                        <div className="text-sm font-bold text-green-600">৳{item.price}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleItemQuantityChange(item.id, (selectedItems[item.id] || 0) - 1)}
                          className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full font-bold"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-semibold">
                          {selectedItems[item.id] || 0}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleItemQuantityChange(item.id, (selectedItems[item.id] || 0) + 1)}
                          className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-full font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                {totalPrice > 0 && (
                  <div className="mt-4 pt-4 border-t-2 border-green-300">
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-green-600">৳{totalPrice}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Pickup Location */}
            <div className="border-2 border-blue-200 rounded-lg p-4">
              <h3 className="text-lg font-bold text-gray-800 mb-3">📍 Pickup Location</h3>
              <div className="mb-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useMapForPickup}
                    onChange={(e) => setUseMapForPickup(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-gray-700">Use map to select location</span>
                </label>
              </div>
              
              {useMapForPickup ? (
                <div>
                  <MapPicker onLocationSelect={setPickupLocation} />
                  {pickupLocation && (
                    <div className="mt-2 p-2 bg-blue-50 rounded text-sm text-gray-700">
                      📍 {pickupLocation.address}
                    </div>
                  )}
                </div>
              ) : (
                <input
                  type="text"
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter pickup address (e.g., Joypurhat Sadar, Main Road)"
                />
              )}

              {/* Items to Pickup - Only for delivery orders */}
              {orderType === 'delivery' && (
                <div className="mt-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    📦 What items should the rider pick up? *
                  </label>
                  <textarea
                    value={itemsToPickup}
                    onChange={(e) => setItemsToPickup(e.target.value)}
                    required
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 2 kg chicken from ABC Store, 1 bag rice, medicine from City Pharmacy"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Be specific: item names, quantities, and shop names
                  </p>
                </div>
              )}
            </div>

            {/* Delivery Location */}
            <div className="border-2 border-purple-200 rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-bold text-gray-800">📍 Delivery Location</h3>
                <button
                  type="button"
                  onClick={async () => {
                    setLoadingGPS(true);
                    try {
                      const coords = await getCurrentLocation();
                      const address = await getAddressFromCoords(coords.lat, coords.lng);
                      setDeliveryLocation({ ...coords, address });
                      setUseMapForDelivery(false);
                      alert('✅ Current location detected!\n📍 ' + address);
                    } catch (error) {
                      alert('❌ Could not get your location. Please enable GPS and allow location access.');
                    } finally {
                      setLoadingGPS(false);
                    }
                  }}
                  disabled={loadingGPS}
                  className="bg-[#00AB66] hover:bg-[#008F56] text-white px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-50"
                >
                  {loadingGPS ? '📍 Loading...' : '📍 Use My Location'}
                </button>
              </div>
              <div className="mb-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useMapForDelivery}
                    onChange={(e) => setUseMapForDelivery(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-gray-700">Use map to select location manually</span>
                </label>
              </div>
              
              {useMapForDelivery ? (
                <div>
                  <MapPicker onLocationSelect={setDeliveryLocation} />
                  {deliveryLocation && (
                    <div className="mt-2 p-2 bg-purple-50 rounded text-sm text-gray-700">
                      📍 {deliveryLocation.address}
                    </div>
                  )}
                </div>
              ) : (
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter delivery address (e.g., Joypurhat College Road)"
                />
              )}
            </div>

            {/* Schedule Time */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                ⏰ Schedule Pickup Time (Optional)
              </label>
              <input
                type="datetime-local"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                Leave empty for immediate pickup
              </p>
            </div>

            {/* Instructions */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                📝 Special Instructions (Optional)
              </label>
              <textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Any special instructions for the rider..."
              />
            </div>

            {/* Payment Method */}
            <div className="border-2 border-green-200 rounded-lg p-4 bg-green-50">
              <h3 className="text-lg font-bold text-gray-800 mb-3">💰 Payment Method</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                {(['cash', 'bkash', 'nagad', 'rocket'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`p-3 rounded-lg border-2 transition ${
                      paymentMethod === method
                        ? 'border-[#00AB66] bg-white text-[#008F56] font-bold'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {method === 'cash' ? '💵 Cash' : method.toUpperCase()}
                  </button>
                ))}
              </div>
              
              {paymentMethod !== 'cash' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Transaction ID (Optional)
                  </label>
                  <input
                    type="text"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AB66] focus:border-transparent"
                    placeholder={`Enter ${paymentMethod.toUpperCase()} Transaction ID`}
                  />
                  <p className="text-xs text-gray-600 mt-1">
                    If you've already paid via {paymentMethod.toUpperCase()}, enter the transaction ID
                  </p>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#00AB66] hover:bg-[#008F56] text-white font-bold py-4 px-6 rounded-lg transform hover:scale-105 transition shadow-lg"
            >
              🚀 Place Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OrderForm;
