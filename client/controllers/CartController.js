angular.module('restaurantApp')
  .controller('CartController', function($scope, $rootScope, $location, CartService, OrderService) {
    $scope.cart = CartService.getCart();
    $scope.paymentMethods = ['Cash on Delivery', 'UPI on Delivery', 'Card on Delivery'];
    $scope.checkout = {
      deliveryAddress: {
        city: 'Ahmedabad'
      },
      paymentMethod: 'Cash on Delivery'
    };

    $scope.getTotal = CartService.getTotal;

    $scope.increase = function(item) {
      CartService.updateQuantity(item._id, item.quantity + 1);
    };

    $scope.decrease = function(item) {
      CartService.updateQuantity(item._id, item.quantity - 1);
    };

    $scope.remove = function(item) {
      CartService.removeFromCart(item._id);
      $scope.cart = CartService.getCart();
      $rootScope.showAlert('success', item.name + ' removed from cart.');
    };

    $scope.placeOrder = function(form) {
      if (form.$invalid) {
        $rootScope.showAlert('danger', 'Please complete delivery address and payment method.');
        return;
      }

      var items = $scope.cart.map(function(item) {
        return {
          menuItemId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        };
      });

      OrderService.placeOrder(items, $scope.checkout).then(function() {
        CartService.clearCart();
        $scope.cart = CartService.getCart();
        $rootScope.showAlert('success', 'Order placed successfully.');
        $location.path('/orders');
      }, function(error) {
        $rootScope.showAlert('danger', error.data && error.data.message || 'Unable to place order.');
      });
    };
  });
