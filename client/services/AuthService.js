angular.module('restaurantApp')
  .factory('AuthService', function($http, $q, $window, API_URL) {
    function saveSession(response) {
      $window.localStorage.setItem('rh_token', response.data.token);
      $window.localStorage.setItem('rh_user', JSON.stringify(response.data.user));
      return response.data;
    }

    function saveDemoSession(user) {
      return saveSession({
        data: {
          token: 'demo-token-' + user.role,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
          }
        }
      });
    }

    function getUser() {
      var user = $window.localStorage.getItem('rh_user');
      return user ? JSON.parse(user) : null;
    }

    function getDemoUsers() {
      var savedUsers = JSON.parse($window.localStorage.getItem('rh_demo_users') || '[]');
      return [
        { id: 'demo-admin', name: 'RestaurantHub Admin', email: 'admin@restauranthub.com', password: 'admin123', role: 'admin' },
        { id: 'demo-user', name: 'Sample User', email: 'user@restauranthub.com', password: 'user123', role: 'user' }
      ].concat(savedUsers);
    }

    return {
      login: function(credentials) {
        return $http.post(API_URL + '/auth/login', credentials).then(saveSession).catch(function() {
          var user = getDemoUsers().find(function(demoUser) {
            return demoUser.email === credentials.email && demoUser.password === credentials.password;
          });

          if (!user) {
            return $q.reject({ data: { message: 'Invalid demo email or password.' } });
          }

          return saveDemoSession(user);
        });
      },
      register: function(user) {
        return $http.post(API_URL + '/auth/register', user).then(saveSession).catch(function() {
          var demoUsers = JSON.parse($window.localStorage.getItem('rh_demo_users') || '[]');
          var exists = getDemoUsers().some(function(existing) {
            return existing.email === user.email;
          });

          if (exists) {
            return $q.reject({ data: { message: 'Email is already registered.' } });
          }

          var newUser = {
            id: 'demo-user-' + Date.now(),
            name: user.name,
            email: user.email,
            password: user.password,
            role: 'user'
          };

          demoUsers.push(newUser);
          $window.localStorage.setItem('rh_demo_users', JSON.stringify(demoUsers));
          return saveDemoSession(newUser);
        });
      },
      logout: function() {
        $window.localStorage.removeItem('rh_token');
        $window.localStorage.removeItem('rh_user');
      },
      getToken: function() {
        return $window.localStorage.getItem('rh_token');
      },
      getUser: getUser,
      isLoggedIn: function() {
        return !!$window.localStorage.getItem('rh_token');
      },
      isAdmin: function() {
        var user = getUser();
        return !!user && user.role === 'admin';
      }
    };
  });
