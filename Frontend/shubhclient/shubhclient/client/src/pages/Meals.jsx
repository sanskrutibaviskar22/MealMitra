import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Meals() {
  const navigate = useNavigate();
  const [meals, setMeals] = useState([]);
  const [filteredMeals, setFilteredMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch meals from API
  useEffect(() => {
    const fetchMeals = async () => {
      try {
        setLoading(true);
        
        // Get token from sessionStorage (for auto-logout on browser close)
        const token = sessionStorage.getItem('token');
        
        // Set up headers with token
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };
        
        const response = await axios.get('http://localhost:9999/api/homemaker/menu', config);
        setMeals(response.data);
        setFilteredMeals(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchMeals();
  }, []);

  // Determine if meal is veg or non-veg based on food name
  const getMealType = (foodName) => {
    const nonVegKeywords = [
      'chicken', 'mutton', 'fish', 'egg', 'meat', 'prawn', 'biryani',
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

  // Handle order navigation
  const handleOrderClick = (mealId) => {
    navigate(`/details/${mealId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading meals...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-red-600">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative pt-40 px-6 pb-6">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: "url('/images/mm.jpg')",
          zIndex: -1
        }}
      >
        {/* Semi-transparent overlay for better readability */}
        <div className="absolute inset-0 bg-white/80"></div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto relative">
        {/* Meal Type Filter */}
        <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Filter by Type</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilteredMeals(meals)}
              className="px-6 py-2 rounded-full font-medium bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all"
            >
              All Types
            </button>
            <button
              onClick={() => setFilteredMeals(meals.filter(meal => getMealType(meal.foodName) === 'VEG'))}
              className="px-6 py-2 rounded-full font-medium bg-green-100 text-green-700 hover:bg-green-200 transition-all"
            >
              🥗 Vegetarian
            </button>
            <button
              onClick={() => setFilteredMeals(meals.filter(meal => getMealType(meal.foodName) === 'NON-VEG'))}
              className="px-6 py-2 rounded-full font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-all"
            >
              🍗 Non-Vegetarian
            </button>
          </div>
        </div>

        {/* Meals Grid */}
        {filteredMeals.length === 0 ? (
          <div className="text-center text-gray-600 text-xl py-12">
            No meals found for the selected filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMeals.map(meal => (
              <div
                key={meal.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 text-white">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-bold">{meal.foodName}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      getMealType(meal.foodName) === 'VEG' 
                        ? 'bg-green-500' 
                        : 'bg-red-600'
                    }`}>
                      {getMealType(meal.foodName)}
                    </span>
                  </div>
                  <p className="text-sm mt-1 opacity-90">{meal.category}</p>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  {/* Kitchen Info */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 text-lg mb-2">
                      🏪 {meal.homemaker.kitchenName}
                    </h4>
                    <div className="space-y-1 text-gray-600">
                      <p className="flex items-center">
                        <span className="font-medium mr-2">📍</span>
                        {meal.homemaker.location}
                      </p>
                      <p className="flex items-center">
                        <span className="font-medium mr-2">📞</span>
                        <a 
                          href={`tel:${meal.homemaker.phone}`}
                          className="text-blue-600 hover:underline"
                        >
                          {meal.homemaker.phone}
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Price and Quantity */}
                  <div className="border-t pt-4 flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">Price</p>
                      <p className="text-2xl font-bold text-green-600">₹{meal.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Available</p>
                      <p className="text-xl font-semibold text-gray-800">
                        {meal.quantity} {meal.quantity === 1 ? 'plate' : 'plates'}
                      </p>
                    </div>
                  </div>

                  {/* Order Button */}
                  <button 
                    onClick={() => handleOrderClick(meal.id)}
                    className={`w-full mt-4 py-3 rounded-lg font-semibold transition-all ${
                      meal.quantity > 0
                        ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    disabled={meal.quantity === 0}
                  >
                    {meal.quantity > 0 ? 'Order Now' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Meals;