angular.module('restaurantApp')
  .factory('CartService', function($window) {
    var storageKey = 'rh_cart';
    var cart = JSON.parse($window.localStorage.getItem(storageKey) || '[]');

    function persist() {
      $window.localStorage.setItem(storageKey, JSON.stringify(cart));
    }

    return {
      addToCart: function(item) {
        var existing = cart.find(function(cartItem) {
          return cartItem._id === item._id;
        });

        if (existing) {
          existing.quantity += 1;
        } else {
          cart.push({
            _id: item._id,
            restaurantId: item.restaurantId,
            restaurantName: item.restaurantName,
            name: item.name,
            price: item.price,
            imageUrl: item.imageUrl,
            quantity: 1
          });
        }

        persist();
      },
      removeFromCart: function(id) {
        cart = cart.filter(function(item) {
          return item._id !== id;
        });
        persist();
      },
      updateQuantity: function(id, quantity) {
        var item = cart.find(function(cartItem) {
          return cartItem._id === id;
        });

        if (item) {
          item.quantity = Math.max(1, quantity);
          persist();
        }
      },
      getCart: function() {
        return cart;
      },
      clearCart: function() {
        cart = [];
        persist();
      },
      getTotal: function() {
        return cart.reduce(function(total, item) {
          return total + (item.price * item.quantity);
        }, 0);
      },
      getCount: function() {
        return cart.reduce(function(total, item) {
          return total + item.quantity;
        }, 0);
      }
    };
  });
