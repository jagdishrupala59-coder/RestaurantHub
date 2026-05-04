angular.module('restaurantApp')
  .controller('NavController', function($scope, $location, AuthService, CartService) {
    $scope.isLoggedIn = AuthService.isLoggedIn;
    $scope.isAdmin = AuthService.isAdmin;
    $scope.cartCount = CartService.getCount;

    $scope.logout = function() {
      AuthService.logout();
      $location.path('/login');
    };
  });
