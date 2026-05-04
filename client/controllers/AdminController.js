angular.module('restaurantApp')
  .controller('AdminController', function($scope, $rootScope, MenuService, OrderService) {
    $scope.categories = ['Starters', 'Main Course', 'Drinks', 'Desserts'];
    $scope.statuses = ['pending', 'preparing', 'delivered'];
    $scope.menuItems = [];
    $scope.orders = [];
    $scope.menuForm = { category: 'Starters', isAvailable: true };
    $scope.editing = false;

    function loadMenu() {
      MenuService.getAll().then(function(response) {
        $scope.menuItems = response.data;
      });
    }

    function loadOrders() {
      OrderService.getAllOrders().then(function(response) {
        $scope.orders = response.data;
      });
    }

    $scope.saveItem = function(form) {
      if (form.$invalid) {
        return;
      }

      var request = $scope.editing
        ? MenuService.updateItem($scope.menuForm)
        : MenuService.addItem($scope.menuForm);

      request.then(function() {
        $rootScope.showAlert('success', $scope.editing ? 'Menu item updated.' : 'Menu item added.');
        $scope.resetForm(form);
        loadMenu();
      }, function(error) {
        $rootScope.showAlert('danger', error.data && error.data.message || 'Unable to save menu item.');
      });
    };

    $scope.editItem = function(item) {
      $scope.editing = true;
      $scope.menuForm = angular.copy(item);
    };

    $scope.deleteItem = function(item) {
      if (!confirm('Delete ' + item.name + '?')) {
        return;
      }

      MenuService.deleteItem(item._id).then(function() {
        $rootScope.showAlert('success', 'Menu item deleted.');
        loadMenu();
      }, function(error) {
        $rootScope.showAlert('danger', error.data && error.data.message || 'Unable to delete menu item.');
      });
    };

    $scope.resetForm = function(form) {
      $scope.editing = false;
      $scope.menuForm = { category: 'Starters', isAvailable: true };
      if (form) {
        form.$setPristine();
        form.$setUntouched();
      }
    };

    $scope.updateStatus = function(order) {
      OrderService.updateStatus(order._id, order.status).then(function() {
        $rootScope.showAlert('success', 'Order status updated.');
      }, function(error) {
        $rootScope.showAlert('danger', error.data && error.data.message || 'Unable to update status.');
      });
    };

    $scope.statusClass = function(status) {
      return 'status-' + status;
    };

    loadMenu();
    loadOrders();
  });
