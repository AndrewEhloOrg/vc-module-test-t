// Call this to register your module to main application
var moduleName = 'AndrewEhloOrg.TestT';

if (AppDependencies !== undefined) {
    AppDependencies.push(moduleName);
}

angular.module(moduleName, [])
    .config(['$stateProvider',
        function ($stateProvider) {
            $stateProvider
                .state('workspace.TestTState', {
                    url: '/test-t',
                    templateUrl: '$(Platform)/Scripts/common/templates/home.tpl.html',
                    controller: [
                        'platformWebApp.bladeNavigationService',
                        function (bladeNavigationService) {
                            var newBlade = {
                                id: 'blade1',
                                controller: 'AndrewEhloOrg.TestT.helloWorldController',
                                template: 'Modules/$(AndrewEhloOrg.TestT)/Scripts/blades/hello-world.html',
                                isClosingDisabled: true,
                            };
                            bladeNavigationService.showBlade(newBlade);
                        }
                    ]
                });
        }
    ])
    .run(['platformWebApp.mainMenuService', '$state',
        function (mainMenuService, $state) {
            //Register module in main menu
            var menuItem = {
                path: 'browse/test-t',
                icon: 'fa fa-cube',
                title: 'TestT',
                priority: 100,
                action: function () { $state.go('workspace.TestTState'); },
                permission: 'test-t:access',
            };
            mainMenuService.addMenuItem(menuItem);
        }
    ]);
