angular.module('restaurantApp')
  .controller('HomeController', function($scope, MenuService) {
    $scope.featuredItems = [];
    $scope.restaurants = [];
    $scope.cities = ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'];

    MenuService.getRestaurants().then(function(response) {
      $scope.restaurants = response.data.slice(0, 6);
    });

    MenuService.getAll().then(function(response) {
      $scope.featuredItems = response.data.slice(0, 6);
    });
  });
