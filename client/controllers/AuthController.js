angular.module('restaurantApp')
  .controller('AuthController', function($scope, $rootScope, $location, AuthService) {
    $scope.loginData = {};
    $scope.registerData = {};

    $scope.login = function(form) {
      if (form.$invalid) {
        return;
      }

      AuthService.login($scope.loginData).then(function() {
        $rootScope.showAlert('success', 'Welcome back.');
        $location.path('/');
      }, function(error) {
        $rootScope.showAlert('danger', error.data && error.data.message || 'Login failed.');
      });
    };

    $scope.register = function(form) {
      if (form.$invalid) {
        return;
      }

      AuthService.register($scope.registerData).then(function() {
        $rootScope.showAlert('success', 'Account created.');
        $location.path('/');
      }, function(error) {
        $rootScope.showAlert('danger', error.data && error.data.message || 'Registration failed.');
      });
    };
  });
