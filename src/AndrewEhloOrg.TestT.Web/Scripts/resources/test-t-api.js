angular.module('AndrewEhloOrg.TestT')
    .factory('AndrewEhloOrg.TestT.webApi', ['$resource', function ($resource) {
        return $resource('api/test-t');
    }]);
