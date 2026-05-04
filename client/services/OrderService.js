angular.module('restaurantApp')
  .factory('OrderService', function($http, $q, $window, API_URL) {
    var storageKey = 'rh_demo_orders';

    function getOrders() {
      return JSON.parse($window.localStorage.getItem(storageKey) || '[]');
    }

    function saveOrders(orders) {
      $window.localStorage.setItem(storageKey, JSON.stringify(orders));
    }

    function currentUser() {
      return JSON.parse($window.localStorage.getItem('rh_user') || 'null');
    }

    function fallback(data) {
      return $q.when({ data: angular.copy(data) });
    }

    return {
      placeOrder: function(items, checkout) {
        return $http.post(API_URL + '/orders', {
          items: items,
          deliveryAddress: checkout.deliveryAddress,
          paymentMethod: checkout.paymentMethod
        }).catch(function() {
          var user = currentUser();
          var orders = getOrders();
          var order = {
            _id: 'demo-order-' + Date.now(),
            userId: user || { id: 'demo-user', name: 'Sample User', email: 'user@restauranthub.com' },
            items: items.map(function(item) {
              return {
                menuItemId: {
                  _id: item.menuItemId,
                  name: item.name,
                  price: item.price
                },
                quantity: item.quantity
              };
            }),
            totalPrice: items.reduce(function(total, item) {
              return total + (item.price * item.quantity);
            }, 0),
            deliveryAddress: checkout.deliveryAddress,
            paymentMethod: checkout.paymentMethod,
            status: 'pending',
            createdAt: new Date().toISOString()
          };

          orders.unshift(order);
          saveOrders(orders);
          return fallback(order);
        });
      },
      getMyOrders: function() {
        return $http.get(API_URL + '/orders/my').catch(function() {
          var user = currentUser();
          var orders = getOrders().filter(function(order) {
            return !user || order.userId.id === user.id;
          });
          return fallback(orders);
        });
      },
      getAllOrders: function() {
        return $http.get(API_URL + '/orders').catch(function() {
          return fallback(getOrders());
        });
      },
      updateStatus: function(orderId, status) {
        return $http.put(API_URL + '/orders/' + orderId + '/status', { status: status }).catch(function() {
          var orders = getOrders().map(function(order) {
            if (order._id === orderId) {
              order.status = status;
            }
            return order;
          });
          saveOrders(orders);
          return fallback(orders.find(function(order) {
            return order._id === orderId;
          }));
        });
      }
    };
  });
