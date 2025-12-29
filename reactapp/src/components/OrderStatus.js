import React, { useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

const OrderStatus = () => {
  const { id } = useParams();
  const { getOrderById, updateOrderQuantity } = useOrder();
  const history = useHistory();
  const order = getOrderById(id);
  const [currentQuantity, setCurrentQuantity] = useState(order ? order.quantity : 0);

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
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">Update Quantity</h1>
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

  const handleIncrease = () => {
    const newQuantity = currentQuantity + 1;
    setCurrentQuantity(newQuantity);
    updateOrderQuantity(parseInt(id), newQuantity);
  };

  const handleDecrease = () => {
    if (currentQuantity > 0) {
      const newQuantity = currentQuantity - 1;
      setCurrentQuantity(newQuantity);
      updateOrderQuantity(parseInt(id), newQuantity);
    }
  };

  const handleBackToOrder = () => {
    history.push(`/order/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 py-8">
      <div className="max-w-md mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 text-center">
            <h1 className="text-4xl font-bold mb-2">Update Quantity</h1>
            <p className="text-green-100 text-xl font-medium">{order.productName}</p>
          </div>
          
          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">Modify Quantity</h2>
              <p className="text-xl text-gray-700 font-bold mb-6">Current Quantity: {currentQuantity}</p>
              
              <div className="flex items-center justify-center space-x-6">
                <button 
                  onClick={handleDecrease} 
                  disabled={currentQuantity <= 0}
                  className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white rounded-full text-3xl font-bold shadow-lg transform hover:scale-110 transition-all duration-200 flex items-center justify-center"
                >
                  -
                </button>
                
                <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl px-8 py-6 min-w-[100px] border-2 border-purple-200">
                  <span className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{currentQuantity}</span>
                </div>
                
                <button 
                  onClick={handleIncrease}
                  className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full text-3xl font-bold shadow-lg transform hover:scale-110 transition-all duration-200 flex items-center justify-center"
                >
                  +
                </button>
              </div>
              
              <p className="text-sm text-gray-600 mt-6 font-medium">Tap + or - to adjust quantity</p>
            </div>
            
            <button 
              onClick={handleBackToOrder}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-4 px-6 rounded-xl font-bold shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Back to Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderStatus;