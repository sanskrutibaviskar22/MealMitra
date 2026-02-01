import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Details() {
  const { id } = useParams(); // Get menu item ID from URL
  const navigate = useNavigate();
  
  const [meal, setMeal] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  // Fetch meal details
  useEffect(() => {
    const fetchMealDetails = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };
        
        const response = await axios.get(`http://localhost:9999/api/homemaker/menu/${id}`, config);
        setMeal(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchMealDetails();
  }, [id]);

  // Determine if meal is veg or non-veg
  const getMealType = (foodName) => {
    const nonVegKeywords = [
      'chicken', 'mutton', 'fish', 'egg', 'meat', 'prawn',
      'nonveg', 'non-veg', 'non veg', 'pork', 'beef', 'lamb', 'turkey',
      'duck', 'crab', 'lobster', 'shrimp', 'seafood', 'bacon', 'sausage',
      'ham', 'salami', 'pepperoni', 'anchovies', 'tuna', 'salmon'
    ];
    const lowerCaseName = foodName.toLowerCase();
    
    for (let keyword of nonVegKeywords) {
      if (lowerCaseName.includes(keyword)) {
        return 'NON-VEG';
      }
    }
    return 'VEG';
  };

  // Handle quantity change
  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= meal.quantity) {
      setQuantity(newQuantity);
    }
  };

  // Calculate total amount
  const calculateTotal = () => {
    return (meal.price * quantity).toFixed(2);
  };

  // Handle order placement
  const handlePlaceOrder = async () => {
    try {
      setOrderLoading(true);
      const token = localStorage.getItem('token');
      
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      const orderData = {
        homemakerId: meal.homemaker.id,
        items: [
          {
            menuId: meal.id,
            quantity: quantity
          }
        ]
      };

      const response = await axios.post(
        'http://localhost:9999/api/customer/order',
        orderData,
        config
      );

      console.log('Order placed successfully:', response.data);
      setOrderSuccess(true);
      setOrderLoading(false);

      // Redirect to orders page or show success message
      setTimeout(() => {
        navigate('/meals'); // or navigate to orders page
      }, 2000);

    } catch (err) {
      console.error('Order failed:', err);
      setError(err.response?.data?.message || 'Failed to place order');
      setOrderLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading meal details...</div>
      </div>
    );
  }

  if (error && !meal) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-red-600">Error: {error}</div>
      </div>
    );
  }

  if (!meal) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Meal not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/meals')}
          className="mb-6 flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
        >
          <span className="mr-2">←</span> Back to All Menus
        </button>

        {/* Success Message */}
        {orderSuccess && (
          <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
            <p className="font-semibold">✓ Order placed successfully!</p>
            <p className="text-sm">Your order from {meal.homemaker.kitchenName} has been confirmed. Redirecting...</p>
          </div>
        )}

        {/* Error Message */}
        {error && meal && (
          <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
            <p className="font-semibold">✗ {error}</p>
          </div>
        )}

        {/* Meal Details Card */}
        <div className="bg-white rounded-xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white">
            <div className="mb-4">
              <p className="text-sm opacity-80 mb-1">From</p>
              <h2 className="text-xl font-semibold">🏪 {meal.homemaker.kitchenName}</h2>
              <p className="text-sm opacity-90">📍 {meal.homemaker.location}</p>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold mb-2">{meal.foodName}</h1>
                <p className="text-lg opacity-90">{meal.category}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                getMealType(meal.foodName) === 'VEG' 
                  ? 'bg-green-500' 
                  : 'bg-red-600'
              }`}>
                {getMealType(meal.foodName)}
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="p-8">
            {/* Kitchen Information */}
            <div className="mb-8 pb-8 border-b">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact & Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">📞</span>
                  <div>
                    <p className="text-sm text-gray-500">Contact Number</p>
                    <a 
                      href={`tel:${meal.homemaker.phone}`}
                      className="text-lg font-semibold text-blue-600 hover:underline"
                    >
                      {meal.homemaker.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-3">📧</span>
                  <div>
                    <p className="text-sm text-gray-500">Email Address</p>
                    <p className="text-lg font-semibold text-gray-800">{meal.homemaker.user.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Price and Availability */}
            <div className="mb-8 pb-8 border-b">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Pricing & Availability</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Price per plate</p>
                  <p className="text-3xl font-bold text-green-600">₹{meal.price}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Available plates</p>
                  <p className="text-3xl font-bold text-blue-600">{meal.quantity}</p>
                </div>
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Select Quantity</h2>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className={`w-12 h-12 rounded-full font-bold text-xl ${
                    quantity <= 1
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
                  } transition-all`}
                >
                  -
                </button>
                <div className="bg-gray-100 px-8 py-3 rounded-lg">
                  <p className="text-3xl font-bold text-gray-800">{quantity}</p>
                </div>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= meal.quantity}
                  className={`w-12 h-12 rounded-full font-bold text-xl ${
                    quantity >= meal.quantity
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
                  } transition-all`}
                >
                  +
                </button>
                <span className="text-gray-600">
                  (Max: {meal.quantity} plates)
                </span>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Summary</h2>
              <div className="space-y-2">
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Item:</span>
                  <span className="font-semibold">{meal.foodName}</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="font-semibold">{quantity} plate{quantity > 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Price per plate:</span>
                  <span className="font-semibold">₹{meal.price}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between text-2xl">
                    <span className="font-bold text-gray-800">Total Amount:</span>
                    <span className="font-bold text-green-600">₹{calculateTotal()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Place Order Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={orderLoading || meal.quantity === 0 || orderSuccess}
              className={`w-full py-4 rounded-lg font-bold text-xl transition-all ${
                orderLoading || orderSuccess
                  ? 'bg-gray-400 cursor-not-allowed'
                  : meal.quantity === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-lg hover:shadow-xl'
              }`}
            >
              {orderLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-6 w-6 mr-3" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Placing Order...
                </span>
              ) : orderSuccess ? (
                '✓ Order Placed Successfully!'
              ) : meal.quantity === 0 ? (
                'Out of Stock'
              ) : (
                `Place Order - ₹${calculateTotal()}`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;
