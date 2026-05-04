angular.module('restaurantApp')
  .controller('MenuController', function($scope, $rootScope, MenuService, CartService) {
    $scope.cities = ['All Gujarat', 'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'];
    $scope.categories = ['All', 'Starters', 'Main Course', 'Drinks', 'Desserts'];
    $scope.selectedCity = 'Ahmedabad';
    $scope.selectedCategory = 'All';
    $scope.restaurants = [];
    $scope.selectedRestaurant = null;
    $scope.menuItems = [];

    function loadRestaurants() {
      MenuService.getRestaurantsByCity($scope.selectedCity).then(function(response) {
        $scope.restaurants = response.data;
        if (!$scope.selectedRestaurant || !$scope.restaurants.some(function(restaurant) {
          return restaurant._id === $scope.selectedRestaurant._id;
        })) {
          $scope.selectedRestaurant = $scope.restaurants[0] || null;
        }
        loadMenu();
      }, function(error) {
        $rootScope.showAlert('danger', error.data && error.data.message || 'Unable to load restaurants.');
      });
    }

    function loadMenu() {
      if (!$scope.selectedRestaurant) {
        $scope.menuItems = [];
        return;
      }

      MenuService.getByRestaurant($scope.selectedRestaurant._id).then(function(response) {
        var items = response.data;
        $scope.menuItems = $scope.selectedCategory === 'All'
          ? items
          : items.filter(function(item) {
            return item.category === $scope.selectedCategory;
          });
      });
    }

    $scope.selectCity = function(city) {
      $scope.selectedCity = city;
      $scope.selectedCategory = 'All';
      loadRestaurants();
    };

    $scope.selectRestaurant = function(restaurant) {
      $scope.selectedRestaurant = restaurant;
      $scope.selectedCategory = 'All';
      loadMenu();
    };

    $scope.filterByCategory = function(category) {
      $scope.selectedCategory = category;
      loadMenu();
    };

    $scope.addToCart = function(item) {
      CartService.addToCart(item);
      $rootScope.showAlert('success', item.name + ' added to cart.');
    };

    loadRestaurants();
  });
