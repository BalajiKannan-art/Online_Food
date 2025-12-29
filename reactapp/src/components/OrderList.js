import React from 'react';
import { useOrder } from '../context/OrderContext';
import { useHistory } from 'react-router-dom';

const OrderList = () => {
  const { orders } = useOrder();
  const history = useHistory();

  const handleOrderClick = (order) => {
    history.push(`/order/${order.id}`);
  };

  const handleAddOrderClick = () => {
    history.push('/add-order');
  };

  const handleNonExistentOrderClick = () => {
    history.push('/order/999999');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Order List</h1>
            <button 
              onClick={handleAddOrderClick}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Add Order
            </button>
          </div>
          
          {orders.length === 0 ? (
            <div className="text-center py-12">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">No orders yet!</h3>
              <p className="text-gray-600 mb-6">Start by adding your first order</p>
              <button 
                onClick={handleAddOrderClick}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Add Your First Order
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {orders.map((order) => (
                <div 
                  key={order.id} 
                  onClick={() => handleOrderClick(order)} 
                  className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-transparent hover:border-purple-300 rounded-xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-102"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{order.productName}</h3>
                      <p className="text-sm text-purple-600 font-medium mb-2">Order #{order.id}</p>
                      <p className="text-sm text-gray-700 font-medium">Qty: {order.quantity}</p>
                    </div>
                    <span className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-md">✓ Ready</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div 
            onClick={handleNonExistentOrderClick} 
            className="mt-6 bg-gradient-to-r from-red-100 to-pink-100 border-2 border-red-300 rounded-xl p-4 hover:from-red-200 hover:to-pink-200 transition-all duration-300 cursor-pointer"
          >
            <h3 className="text-sm font-bold text-red-700">Non-existent Order</h3>
            <p className="text-xs text-red-600">Test error handling</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderList;