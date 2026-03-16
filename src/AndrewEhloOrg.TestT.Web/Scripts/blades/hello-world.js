angular.module('AndrewEhloOrg.TestT')
    .controller('AndrewEhloOrg.TestT.helloWorldController', ['$scope', 'AndrewEhloOrg.TestT.webApi', function ($scope, api) {
        var blade = $scope.blade;
        blade.title = 'TestT';

        blade.refresh = function () {
            api.get(function (data) {
                blade.title = 'TestT.blades.hello-world.title';
                blade.data = data.result;
                blade.isLoading = false;
            });
        };

        blade.refresh();
    }]);
