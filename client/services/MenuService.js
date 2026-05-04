angular.module('restaurantApp')
  .factory('MenuService', function($http, $q, API_URL) {
    var demoRestaurants = [
      {
        _id: 'rest-agashiye',
        name: 'Agashiye',
        city: 'Ahmedabad',
        area: 'Lal Darwaja',
        cuisine: 'Gujarati Thali, Heritage Dining',
        rating: 4.6,
        deliveryTime: '35-45 min',
        costForTwo: 1400,
        offer: 'Flat 15% off above Rs. 1200',
        imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1100&q=80',
        description: 'A heritage rooftop-style Gujarati dining experience inspired by old Ahmedabad hospitality.'
      },
      {
        _id: 'rest-vishalla',
        name: 'Vishalla',
        city: 'Ahmedabad',
        area: 'Vasna',
        cuisine: 'Gujarati, Village Style',
        rating: 4.5,
        deliveryTime: '40-50 min',
        costForTwo: 1200,
        offer: 'Free chaas with thali orders',
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1100&q=80',
        description: 'Rustic Gujarati meals with a countryside dining mood and generous thali portions.'
      },
      {
        _id: 'rest-gordhan',
        name: 'Gordhan Thal',
        city: 'Ahmedabad',
        area: 'Bodakdev',
        cuisine: 'Gujarati Thali, Vegetarian',
        rating: 4.4,
        deliveryTime: '30-40 min',
        costForTwo: 900,
        offer: 'Combo thali deal available',
        imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1100&q=80',
        description: 'Well-known Gujarati thali restaurant serving farsan, shaak, dal, kadhi, breads, rice, and sweets.'
      },
      {
        _id: 'rest-manek',
        name: 'Manek Chowk Night Bites',
        city: 'Ahmedabad',
        area: 'Old City',
        cuisine: 'Street Food, Pav Bhaji, Sandwiches',
        rating: 4.3,
        deliveryTime: '25-35 min',
        costForTwo: 350,
        offer: 'Buy 2 street plates, get 1 drink',
        imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1100&q=80',
        description: 'Ahmedabad-style late-evening street food inspired by the famous Manek Chowk food market.'
      },
      {
        _id: 'rest-sambar',
        name: 'Sambar Cafe',
        city: 'Ahmedabad',
        area: 'Bodakdev',
        cuisine: 'South Indian, Dosa, Filter Coffee',
        rating: 4.2,
        deliveryTime: '30-40 min',
        costForTwo: 600,
        offer: '20% off on breakfast orders',
        imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1100&q=80',
        description: 'South Indian comfort food with crisp dosas, idli, vada, sambar, chutneys, and filter coffee.'
      },
      {
        _id: 'rest-surat-locho',
        name: 'Surti Locho House',
        city: 'Surat',
        area: 'Adajan',
        cuisine: 'Surti Snacks, Locho, Khaman',
        rating: 4.4,
        deliveryTime: '25-35 min',
        costForTwo: 300,
        offer: 'Free sev topping on locho',
        imageUrl: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=1100&q=80',
        description: 'Surat snack counter featuring locho, khaman, sev khamani, and city-style quick bites.'
      },
      {
        _id: 'rest-vadodara-cafe',
        name: 'Baroda Coffee House',
        city: 'Vadodara',
        area: 'Alkapuri',
        cuisine: 'Cafe, South Indian, Snacks',
        rating: 4.1,
        deliveryTime: '30-40 min',
        costForTwo: 450,
        offer: 'Coffee and snack combo',
        imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1100&q=80',
        description: 'A Baroda cafe-style menu with filter coffee, dosas, sandwiches, and easy evening snacks.'
      },
      {
        _id: 'rest-rajkot-kathiyawadi',
        name: 'Rajkot Kathiyawadi Rasoi',
        city: 'Rajkot',
        area: 'Kalawad Road',
        cuisine: 'Kathiyawadi, Gujarati',
        rating: 4.5,
        deliveryTime: '35-45 min',
        costForTwo: 700,
        offer: 'Free buttermilk with Kathiyawadi meal',
        imageUrl: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=1100&q=80',
        description: 'Kathiyawadi comfort food with sev tameta, bajra rotla, lasaniya bataka, and chaas.'
      }
    ];

    var demoItems = [
      {
        _id: 'demo-starter-1',
        restaurantId: 'rest-gordhan',
        restaurantName: 'Gordhan Thal',
        name: 'Mini Gujarati Thali',
        description: 'Farsan, two shaak, dal, kadhi, rotli, rice, pickle, papad, and sweet.',
        price: 299,
        category: 'Starters',
        imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        _id: 'demo-starter-2',
        restaurantId: 'rest-manek',
        restaurantName: 'Manek Chowk Night Bites',
        name: 'Manek Chowk Pav Bhaji',
        description: 'Buttery bhaji with toasted pav, onions, lemon, and extra maska.',
        price: 160,
        category: 'Starters',
        imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        _id: 'demo-main-1',
        restaurantId: 'rest-agashiye',
        restaurantName: 'Agashiye',
        name: 'Heritage Gujarati Thali',
        description: 'Premium thali with seasonal shaak, farsan, dal, kadhi, breads, rice, and dessert.',
        price: 850,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        _id: 'demo-main-2',
        restaurantId: 'rest-rajkot-kathiyawadi',
        restaurantName: 'Rajkot Kathiyawadi Rasoi',
        name: 'Sev Tameta With Bajra Rotla',
        description: 'Tangy tomato curry topped with sev, served with bajra rotla and jaggery.',
        price: 260,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        _id: 'demo-drink-1',
        restaurantId: 'rest-vishalla',
        restaurantName: 'Vishalla',
        name: 'Mango Mint Cooler',
        description: 'Fresh mango, mint, lime, and sparkling water over ice.',
        price: 140,
        category: 'Drinks',
        imageUrl: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        _id: 'demo-drink-2',
        restaurantId: 'rest-vadodara-cafe',
        restaurantName: 'Baroda Coffee House',
        name: 'Iced Masala Chai',
        description: 'Spiced black tea chilled with milk and a touch of honey.',
        price: 110,
        category: 'Drinks',
        imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        _id: 'demo-dessert-1',
        restaurantId: 'rest-agashiye',
        restaurantName: 'Agashiye',
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with a molten center and vanilla cream.',
        price: 220,
        category: 'Desserts',
        imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        _id: 'demo-dessert-2',
        restaurantId: 'rest-gordhan',
        restaurantName: 'Gordhan Thal',
        name: 'Classic Gulab Jamun',
        description: 'Soft milk dumplings soaked in fragrant cardamom syrup.',
        price: 180,
        category: 'Desserts',
        imageUrl: 'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        _id: 'demo-surti-1',
        restaurantId: 'rest-surat-locho',
        restaurantName: 'Surti Locho House',
        name: 'Surti Cheese Locho',
        description: 'Steamed locho topped with sev, onion, chutney, masala, and cheese.',
        price: 120,
        category: 'Starters',
        imageUrl: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        _id: 'demo-sambar-1',
        restaurantId: 'rest-sambar',
        restaurantName: 'Sambar Cafe',
        name: 'Mysore Masala Dosa',
        description: 'Crisp dosa with spicy chutney, potato masala, sambar, and coconut chutney.',
        price: 210,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        _id: 'demo-vishalla-1',
        restaurantId: 'rest-vishalla',
        restaurantName: 'Vishalla',
        name: 'Village Style Undhiyu Meal',
        description: 'Seasonal undhiyu served with puri, shrikhand, pickle, and chaas.',
        price: 420,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        _id: 'demo-vadodara-1',
        restaurantId: 'rest-vadodara-cafe',
        restaurantName: 'Baroda Coffee House',
        name: 'Filter Coffee Combo',
        description: 'Strong filter coffee with idli, vada, sambar, and two chutneys.',
        price: 190,
        category: 'Drinks',
        imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      }
    ];

    function fallback(data) {
      return $q.when({ data: angular.copy(data) });
    }

    return {
      getAll: function() {
        return $http.get(API_URL + '/menu').catch(function() {
          return fallback(demoItems);
        });
      },
      getRestaurants: function() {
        return fallback(demoRestaurants);
      },
      getRestaurantsByCity: function(city) {
        if (city === 'All Gujarat') {
          return fallback(demoRestaurants);
        }

        return fallback(demoRestaurants.filter(function(restaurant) {
          return restaurant.city === city;
        }));
      },
      getRestaurant: function(id) {
        return fallback(demoRestaurants.find(function(restaurant) {
          return restaurant._id === id;
        }));
      },
      getByRestaurant: function(restaurantId) {
        return fallback(demoItems.filter(function(item) {
          return item.restaurantId === restaurantId;
        }));
      },
      getByCategory: function(category) {
        return $http.get(API_URL + '/menu/' + encodeURIComponent(category)).catch(function() {
          return fallback(demoItems.filter(function(item) {
            return item.category === category;
          }));
        });
      },
      addItem: function(item) {
        return $http.post(API_URL + '/menu', item).catch(function() {
          var newItem = angular.copy(item);
          newItem._id = 'demo-' + Date.now();
          demoItems.push(newItem);
          return fallback(newItem);
        });
      },
      updateItem: function(item) {
        return $http.put(API_URL + '/menu/' + item._id, item).catch(function() {
          demoItems = demoItems.map(function(existing) {
            return existing._id === item._id ? angular.copy(item) : existing;
          });
          return fallback(item);
        });
      },
      deleteItem: function(id) {
        return $http.delete(API_URL + '/menu/' + id).catch(function() {
          demoItems = demoItems.filter(function(item) {
            return item._id !== id;
          });
          return fallback({ message: 'Menu item deleted.' });
        });
      }
    };
  });
