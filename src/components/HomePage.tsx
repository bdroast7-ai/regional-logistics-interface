import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { orders } = useApp();

  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const activeOrders = orders.filter(o => o.status === 'accepted' || o.status === 'picked-up').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#00AB66] via-[#00C975] to-[#00D17E]">
      <div className="min-h-screen backdrop-blur-sm bg-white/10 p-4">
        <div className="max-w-6xl mx-auto py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-2 drop-shadow-lg">
              FORDO
            </h1>
            <h2 className="text-4xl md:text-5xl font-bold text-white/95 mb-4 drop-shadow-lg">
              ফর্দ
            </h2>
            <p className="text-xl md:text-2xl text-white/90 drop-shadow">
              Fast, Reliable & Local Delivery in Joypurhat
            </p>
          </div>

          {/* Live Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8 max-w-2xl mx-auto">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-white/30">
              <div className="text-4xl font-bold text-white">{pendingOrders}</div>
              <div className="text-white/90">Pending Orders</div>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-white/30">
              <div className="text-4xl font-bold text-white">{activeOrders}</div>
              <div className="text-white/90">Active Deliveries</div>
            </div>
          </div>

          {/* Main Actions */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <button
              onClick={() => navigate('/order')}
              className="bg-white hover:bg-gray-100 rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition group"
            >
              <div className="text-6xl mb-4">📦</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Place an Order</h2>
              <p className="text-gray-600">
                Get anything delivered from any shop or restaurant in Joypurhat
              </p>
              <div className="mt-4 inline-block bg-[#00AB66] text-white px-6 py-2 rounded-full font-semibold group-hover:bg-[#008F56] transition">
                Order Now →
              </div>
            </button>

            <button
              onClick={() => navigate('/login')}
              className="bg-white hover:bg-gray-100 rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition group"
            >
              <div className="text-6xl mb-4">🏍️</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Rider Login</h2>
              <p className="text-gray-600">
                Login to accept and manage delivery requests in your area
              </p>
              <div className="mt-4 inline-block bg-[#00AB66] text-white px-6 py-2 rounded-full font-semibold group-hover:bg-[#008F56] transition">
                Login →
              </div>
            </button>
          </div>

          {/* Secondary Actions */}
          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <button
              onClick={() => navigate('/login')}
              className="bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-xl p-6 text-center border-2 border-white/30 transform hover:scale-105 transition"
            >
              <div className="text-4xl mb-2">👨‍💼</div>
              <div className="text-white font-bold text-lg">Admin Login</div>
              <div className="text-white/80 text-sm">Manage menu & riders</div>
            </button>

            <button
              onClick={() => {
                const orderId = prompt('Enter your order ID:');
                if (orderId) navigate('/track/' + orderId);
              }}
              className="bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-xl p-6 text-center border-2 border-white/30 transform hover:scale-105 transition"
            >
              <div className="text-4xl mb-2">📍</div>
              <div className="text-white font-bold text-lg">Track Order</div>
              <div className="text-white/80 text-sm">See live status</div>
            </button>

            <button
              onClick={() => {
                alert('Contact us:\n📞 Phone: 01XXX-XXXXXX\n📧 Email: support@joypurhatdelivery.com\n📍 Location: Joypurhat Sadar');
              }}
              className="bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-xl p-6 text-center border-2 border-white/30 transform hover:scale-105 transition"
            >
              <div className="text-4xl mb-2">📞</div>
              <div className="text-white font-bold text-lg">Contact Us</div>
              <div className="text-white/80 text-sm">Get help</div>
            </button>
          </div>

          {/* Features */}
          <div className="mt-12 bg-white/20 backdrop-blur-md rounded-2xl p-8 border-2 border-white/30">
            <h3 className="text-2xl font-bold text-white text-center mb-6">
              ⚡ Why Choose Us?
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-2">🕐</div>
                <div className="text-white font-bold mb-1">Fast Delivery</div>
                <div className="text-white/80 text-sm">Quick pickup and delivery within Joypurhat</div>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">💰</div>
                <div className="text-white font-bold mb-1">Affordable Rates</div>
                <div className="text-white/80 text-sm">Best prices for local delivery service</div>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">📱</div>
                <div className="text-white font-bold mb-1">Live Tracking</div>
                <div className="text-white/80 text-sm">Track your order in real-time</div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-white/70 text-sm">
            <p>© 2024 FORDO - ফর্দ | Serving Joypurhat with ❤️</p>
            <p className="mt-2">
              Made with 💻 to support local businesses | No hosting fees, runs in your browser!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
