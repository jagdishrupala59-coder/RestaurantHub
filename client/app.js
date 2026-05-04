angular.module('restaurantApp', ['ngRoute'])
  .constant('API_URL', 'http://localhost:3000/api')
  .config(function($routeProvider, $httpProvider) {
    $routeProvider
      .when('/', {
        templateUrl: 'views/home.html',
        controller: 'HomeController'
      })
      .when('/menu', {
        templateUrl: 'views/menu.html',
        controller: 'MenuController'
      })
      .when('/cart', {
        templateUrl: 'views/cart.html',
        controller: 'CartController',
        requiresAuth: true
      })
      .when('/orders', {
        templateUrl: 'views/orders.html',
        controller: 'OrdersController',
        requiresAuth: true
      })
      .when('/login', {
        templateUrl: 'views/login.html',
        controller: 'AuthController'
      })
      .when('/register', {
        templateUrl: 'views/register.html',
        controller: 'AuthController'
      })
      .when('/admin', {
        templateUrl: 'views/admin.html',
        controller: 'AdminController',
        requiresAdmin: true
      })
      .otherwise({ redirectTo: '/' });

    $httpProvider.interceptors.push(function($q, $window) {
      return {
        request: function(config) {
          var token = $window.localStorage.getItem('rh_token');
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          return $q.reject(rejection);
        }
      };
    });
  })
  .run(function($rootScope, $location, AuthService) {
    $rootScope.alert = null;

    $rootScope.showAlert = function(type, message) {
      $rootScope.alert = { type: type, message: message };
      setTimeout(function() {
        $rootScope.$applyAsync(function() {
          $rootScope.alert = null;
        });
      }, 3500);
    };

    $rootScope.$on('$routeChangeStart', function(event, next) {
      if (next.requiresAuth && !AuthService.isLoggedIn()) {
        event.preventDefault();
        $location.path('/login');
      }

      if (next.requiresAdmin && !AuthService.isAdmin()) {
        event.preventDefault();
        $location.path('/login');
      }
    });
  });
