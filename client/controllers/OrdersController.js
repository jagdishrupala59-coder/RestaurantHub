angular.module('restaurantApp')
  .controller('OrdersController', function($scope, $rootScope, OrderService) {
    $scope.orders = [];

    $scope.statusClass = function(status) {
      return 'status-' + status;
    };

    OrderService.getMyOrders().then(function(response) {
      $scope.orders = response.data;
    }, function(error) {
      $rootScope.showAlert('danger', error.data && error.data.message || 'Unable to load orders.');
    });
  });
