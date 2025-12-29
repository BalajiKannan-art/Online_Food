import React from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

const OrderDetails = () => {
  const { id } = useParams();
  const { getOrderById } = useOrder();
  const history = useHistory();
  const order = getOrderById(id);

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-400 via-pink-500 to-purple-600 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
            <div className="bg-gradient-to-r from-red-400 to-pink-500 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">Order Details</h1>
            <h2 className="text-2xl font-bold text-red-600 mb-4">Order not found!</h2>
            <p className="text-gray-600 mb-8">The order you're looking for doesn't exist.</p>
            <button 
              onClick={() => history.push('/')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Back to Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleUpdateStatus = () => {
    history.push(`/order/${id}/status`);
  };

  const handleBack = () => {
    history.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white p-6">
            <h1 className="text-4xl font-bold mb-2">Order Details</h1>
            <p className="text-purple-100 text-lg">Order #{id}</p>
          </div>
          
          <div className="p-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-6 border-2 border-blue-200">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{order.productName}</h1>
              <p className="text-xl text-gray-700 font-medium">Quantity: {order.quantity}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-gradient-to-r from-cyan-100 to-blue-100 p-4 rounded-xl border-2 border-cyan-200">
                <p className="text-sm text-cyan-700 font-bold">Order ID</p>
                <p className="text-lg font-bold text-gray-800">#{order.id}</p>
              </div>
              <div className="bg-gradient-to-r from-emerald-100 to-green-100 p-4 rounded-xl border-2 border-emerald-200">
                <p className="text-sm text-emerald-700 font-bold">Status</p>
                <p className="text-lg font-bold text-green-800">✓ Ready</p>
              </div>
              <div className="bg-gradient-to-r from-orange-100 to-yellow-100 p-4 rounded-xl border-2 border-orange-200">
                <p className="text-sm text-orange-700 font-bold">Delivery Time</p>
                <p className="text-lg font-bold text-gray-800">15-20 mins</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleBack}
                className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white py-3 px-6 rounded-xl font-bold shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Back to Orders
              </button>
              <button 
                onClick={handleUpdateStatus}
                className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-3 px-6 rounded-xl font-bold shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Update Order Status
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;