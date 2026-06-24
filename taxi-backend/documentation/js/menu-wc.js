'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">taxi-backend documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AppModule-a0c519ca55edbcc6bb3497feced9d93adbf342ba8dbdc46449aa0879b075eacb4ce70e034c49cb5b349dee5a5edcd814c1f1d97ddbab6bf557795221b570cfed"' : 'data-bs-target="#xs-controllers-links-module-AppModule-a0c519ca55edbcc6bb3497feced9d93adbf342ba8dbdc46449aa0879b075eacb4ce70e034c49cb5b349dee5a5edcd814c1f1d97ddbab6bf557795221b570cfed"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AppModule-a0c519ca55edbcc6bb3497feced9d93adbf342ba8dbdc46449aa0879b075eacb4ce70e034c49cb5b349dee5a5edcd814c1f1d97ddbab6bf557795221b570cfed"' :
                                            'id="xs-controllers-links-module-AppModule-a0c519ca55edbcc6bb3497feced9d93adbf342ba8dbdc46449aa0879b075eacb4ce70e034c49cb5b349dee5a5edcd814c1f1d97ddbab6bf557795221b570cfed"' }>
                                            <li class="link">
                                                <a href="controllers/AppController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-a0c519ca55edbcc6bb3497feced9d93adbf342ba8dbdc46449aa0879b075eacb4ce70e034c49cb5b349dee5a5edcd814c1f1d97ddbab6bf557795221b570cfed"' : 'data-bs-target="#xs-injectables-links-module-AppModule-a0c519ca55edbcc6bb3497feced9d93adbf342ba8dbdc46449aa0879b075eacb4ce70e034c49cb5b349dee5a5edcd814c1f1d97ddbab6bf557795221b570cfed"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-a0c519ca55edbcc6bb3497feced9d93adbf342ba8dbdc46449aa0879b075eacb4ce70e034c49cb5b349dee5a5edcd814c1f1d97ddbab6bf557795221b570cfed"' :
                                        'id="xs-injectables-links-module-AppModule-a0c519ca55edbcc6bb3497feced9d93adbf342ba8dbdc46449aa0879b075eacb4ce70e034c49cb5b349dee5a5edcd814c1f1d97ddbab6bf557795221b570cfed"' }>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthModule.html" data-type="entity-link" >AuthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthModule-4083618ba8af30bd85087aaba1b3bace0b6d8e10b3d1f54fbe19e8325e77a7b3f9e0357ebf15f32b533ed848df0c0ecb98a505506c306ffb595348f871cd7f17"' : 'data-bs-target="#xs-controllers-links-module-AuthModule-4083618ba8af30bd85087aaba1b3bace0b6d8e10b3d1f54fbe19e8325e77a7b3f9e0357ebf15f32b533ed848df0c0ecb98a505506c306ffb595348f871cd7f17"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthModule-4083618ba8af30bd85087aaba1b3bace0b6d8e10b3d1f54fbe19e8325e77a7b3f9e0357ebf15f32b533ed848df0c0ecb98a505506c306ffb595348f871cd7f17"' :
                                            'id="xs-controllers-links-module-AuthModule-4083618ba8af30bd85087aaba1b3bace0b6d8e10b3d1f54fbe19e8325e77a7b3f9e0357ebf15f32b533ed848df0c0ecb98a505506c306ffb595348f871cd7f17"' }>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthModule-4083618ba8af30bd85087aaba1b3bace0b6d8e10b3d1f54fbe19e8325e77a7b3f9e0357ebf15f32b533ed848df0c0ecb98a505506c306ffb595348f871cd7f17"' : 'data-bs-target="#xs-injectables-links-module-AuthModule-4083618ba8af30bd85087aaba1b3bace0b6d8e10b3d1f54fbe19e8325e77a7b3f9e0357ebf15f32b533ed848df0c0ecb98a505506c306ffb595348f871cd7f17"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthModule-4083618ba8af30bd85087aaba1b3bace0b6d8e10b3d1f54fbe19e8325e77a7b3f9e0357ebf15f32b533ed848df0c0ecb98a505506c306ffb595348f871cd7f17"' :
                                        'id="xs-injectables-links-module-AuthModule-4083618ba8af30bd85087aaba1b3bace0b6d8e10b3d1f54fbe19e8325e77a7b3f9e0357ebf15f32b533ed848df0c0ecb98a505506c306ffb595348f871cd7f17"' }>
                                        <li class="link">
                                            <a href="injectables/AuthRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/BankCardModule.html" data-type="entity-link" >BankCardModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-BankCardModule-ab0add3493d9a1c53dfd1afa0fe62802e92f0d7ae841f779c0f2b9eaa26ca76648026e9d313a2093439300a57f5a5d20770d8a3802fbc3fdf2f768932dae6e41"' : 'data-bs-target="#xs-controllers-links-module-BankCardModule-ab0add3493d9a1c53dfd1afa0fe62802e92f0d7ae841f779c0f2b9eaa26ca76648026e9d313a2093439300a57f5a5d20770d8a3802fbc3fdf2f768932dae6e41"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-BankCardModule-ab0add3493d9a1c53dfd1afa0fe62802e92f0d7ae841f779c0f2b9eaa26ca76648026e9d313a2093439300a57f5a5d20770d8a3802fbc3fdf2f768932dae6e41"' :
                                            'id="xs-controllers-links-module-BankCardModule-ab0add3493d9a1c53dfd1afa0fe62802e92f0d7ae841f779c0f2b9eaa26ca76648026e9d313a2093439300a57f5a5d20770d8a3802fbc3fdf2f768932dae6e41"' }>
                                            <li class="link">
                                                <a href="controllers/BankCardController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BankCardController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-BankCardModule-ab0add3493d9a1c53dfd1afa0fe62802e92f0d7ae841f779c0f2b9eaa26ca76648026e9d313a2093439300a57f5a5d20770d8a3802fbc3fdf2f768932dae6e41"' : 'data-bs-target="#xs-injectables-links-module-BankCardModule-ab0add3493d9a1c53dfd1afa0fe62802e92f0d7ae841f779c0f2b9eaa26ca76648026e9d313a2093439300a57f5a5d20770d8a3802fbc3fdf2f768932dae6e41"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-BankCardModule-ab0add3493d9a1c53dfd1afa0fe62802e92f0d7ae841f779c0f2b9eaa26ca76648026e9d313a2093439300a57f5a5d20770d8a3802fbc3fdf2f768932dae6e41"' :
                                        'id="xs-injectables-links-module-BankCardModule-ab0add3493d9a1c53dfd1afa0fe62802e92f0d7ae841f779c0f2b9eaa26ca76648026e9d313a2093439300a57f5a5d20770d8a3802fbc3fdf2f768932dae6e41"' }>
                                        <li class="link">
                                            <a href="injectables/BankCardRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BankCardRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/BankCardService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BankCardService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/CarModule.html" data-type="entity-link" >CarModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-CarModule-0e30b2da6401afac33fc6cd2d08c710aacef12ce1665dc86aee4f69484e6758365408e2c43f617ac5158dff2b5385587e817d47becc53fba508d7f9354cf4084"' : 'data-bs-target="#xs-controllers-links-module-CarModule-0e30b2da6401afac33fc6cd2d08c710aacef12ce1665dc86aee4f69484e6758365408e2c43f617ac5158dff2b5385587e817d47becc53fba508d7f9354cf4084"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-CarModule-0e30b2da6401afac33fc6cd2d08c710aacef12ce1665dc86aee4f69484e6758365408e2c43f617ac5158dff2b5385587e817d47becc53fba508d7f9354cf4084"' :
                                            'id="xs-controllers-links-module-CarModule-0e30b2da6401afac33fc6cd2d08c710aacef12ce1665dc86aee4f69484e6758365408e2c43f617ac5158dff2b5385587e817d47becc53fba508d7f9354cf4084"' }>
                                            <li class="link">
                                                <a href="controllers/CarController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CarController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-CarModule-0e30b2da6401afac33fc6cd2d08c710aacef12ce1665dc86aee4f69484e6758365408e2c43f617ac5158dff2b5385587e817d47becc53fba508d7f9354cf4084"' : 'data-bs-target="#xs-injectables-links-module-CarModule-0e30b2da6401afac33fc6cd2d08c710aacef12ce1665dc86aee4f69484e6758365408e2c43f617ac5158dff2b5385587e817d47becc53fba508d7f9354cf4084"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-CarModule-0e30b2da6401afac33fc6cd2d08c710aacef12ce1665dc86aee4f69484e6758365408e2c43f617ac5158dff2b5385587e817d47becc53fba508d7f9354cf4084"' :
                                        'id="xs-injectables-links-module-CarModule-0e30b2da6401afac33fc6cd2d08c710aacef12ce1665dc86aee4f69484e6758365408e2c43f617ac5158dff2b5385587e817d47becc53fba508d7f9354cf4084"' }>
                                        <li class="link">
                                            <a href="injectables/CarRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CarRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/CarService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CarService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/CarTypeRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CarTypeRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/GeopositionRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >GeopositionRepository</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/ClientModule.html" data-type="entity-link" >ClientModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-ClientModule-89046f0c10786a32de86e9b054d6150fc8e2b479c122bb023b5a2ff6ef048fd1dbbe778eef4b8b12120f28396db0f2caeaf76f07bef5db95e50334e94c852338"' : 'data-bs-target="#xs-controllers-links-module-ClientModule-89046f0c10786a32de86e9b054d6150fc8e2b479c122bb023b5a2ff6ef048fd1dbbe778eef4b8b12120f28396db0f2caeaf76f07bef5db95e50334e94c852338"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-ClientModule-89046f0c10786a32de86e9b054d6150fc8e2b479c122bb023b5a2ff6ef048fd1dbbe778eef4b8b12120f28396db0f2caeaf76f07bef5db95e50334e94c852338"' :
                                            'id="xs-controllers-links-module-ClientModule-89046f0c10786a32de86e9b054d6150fc8e2b479c122bb023b5a2ff6ef048fd1dbbe778eef4b8b12120f28396db0f2caeaf76f07bef5db95e50334e94c852338"' }>
                                            <li class="link">
                                                <a href="controllers/ClientController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ClientController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-ClientModule-89046f0c10786a32de86e9b054d6150fc8e2b479c122bb023b5a2ff6ef048fd1dbbe778eef4b8b12120f28396db0f2caeaf76f07bef5db95e50334e94c852338"' : 'data-bs-target="#xs-injectables-links-module-ClientModule-89046f0c10786a32de86e9b054d6150fc8e2b479c122bb023b5a2ff6ef048fd1dbbe778eef4b8b12120f28396db0f2caeaf76f07bef5db95e50334e94c852338"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-ClientModule-89046f0c10786a32de86e9b054d6150fc8e2b479c122bb023b5a2ff6ef048fd1dbbe778eef4b8b12120f28396db0f2caeaf76f07bef5db95e50334e94c852338"' :
                                        'id="xs-injectables-links-module-ClientModule-89046f0c10786a32de86e9b054d6150fc8e2b479c122bb023b5a2ff6ef048fd1dbbe778eef4b8b12120f28396db0f2caeaf76f07bef5db95e50334e94c852338"' }>
                                        <li class="link">
                                            <a href="injectables/ClientRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ClientRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/ClientService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ClientService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/DriverModule.html" data-type="entity-link" >DriverModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-DriverModule-2af70848d02f713633fe21b46a7e2d61284ab63644aaab6ec5a7cc1166cf4c5247c88183ad705b5499e61b1dd470eea8d5137ecd96185eaa6ad3651c865552c9"' : 'data-bs-target="#xs-controllers-links-module-DriverModule-2af70848d02f713633fe21b46a7e2d61284ab63644aaab6ec5a7cc1166cf4c5247c88183ad705b5499e61b1dd470eea8d5137ecd96185eaa6ad3651c865552c9"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-DriverModule-2af70848d02f713633fe21b46a7e2d61284ab63644aaab6ec5a7cc1166cf4c5247c88183ad705b5499e61b1dd470eea8d5137ecd96185eaa6ad3651c865552c9"' :
                                            'id="xs-controllers-links-module-DriverModule-2af70848d02f713633fe21b46a7e2d61284ab63644aaab6ec5a7cc1166cf4c5247c88183ad705b5499e61b1dd470eea8d5137ecd96185eaa6ad3651c865552c9"' }>
                                            <li class="link">
                                                <a href="controllers/DriverController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DriverController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-DriverModule-2af70848d02f713633fe21b46a7e2d61284ab63644aaab6ec5a7cc1166cf4c5247c88183ad705b5499e61b1dd470eea8d5137ecd96185eaa6ad3651c865552c9"' : 'data-bs-target="#xs-injectables-links-module-DriverModule-2af70848d02f713633fe21b46a7e2d61284ab63644aaab6ec5a7cc1166cf4c5247c88183ad705b5499e61b1dd470eea8d5137ecd96185eaa6ad3651c865552c9"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-DriverModule-2af70848d02f713633fe21b46a7e2d61284ab63644aaab6ec5a7cc1166cf4c5247c88183ad705b5499e61b1dd470eea8d5137ecd96185eaa6ad3651c865552c9"' :
                                        'id="xs-injectables-links-module-DriverModule-2af70848d02f713633fe21b46a7e2d61284ab63644aaab6ec5a7cc1166cf4c5247c88183ad705b5499e61b1dd470eea8d5137ecd96185eaa6ad3651c865552c9"' }>
                                        <li class="link">
                                            <a href="injectables/DriverRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DriverRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/DriverService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DriverService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/NotificationModule.html" data-type="entity-link" >NotificationModule</a>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-NotificationModule-bd6bf1de254e353d66be4161e0ef7403a42def614a8e68f66a4e16742b49b1dc3e48912764f9caeb4924c6bf6b26ee3af0bc1f419383040f469e735d20e71cb1"' : 'data-bs-target="#xs-injectables-links-module-NotificationModule-bd6bf1de254e353d66be4161e0ef7403a42def614a8e68f66a4e16742b49b1dc3e48912764f9caeb4924c6bf6b26ee3af0bc1f419383040f469e735d20e71cb1"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-NotificationModule-bd6bf1de254e353d66be4161e0ef7403a42def614a8e68f66a4e16742b49b1dc3e48912764f9caeb4924c6bf6b26ee3af0bc1f419383040f469e735d20e71cb1"' :
                                        'id="xs-injectables-links-module-NotificationModule-bd6bf1de254e353d66be4161e0ef7403a42def614a8e68f66a4e16742b49b1dc3e48912764f9caeb4924c6bf6b26ee3af0bc1f419383040f469e735d20e71cb1"' }>
                                        <li class="link">
                                            <a href="injectables/NotificationService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NotificationService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/OrderModule.html" data-type="entity-link" >OrderModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-OrderModule-ae1dab716eb1869d6e25e23cf7ad5d437121e857951e9d3dc728d76a9a046d7c3714bd9ccf4657e03cc88faa256d4b9d7739c39f5a014b488108ecb3d8913e92"' : 'data-bs-target="#xs-controllers-links-module-OrderModule-ae1dab716eb1869d6e25e23cf7ad5d437121e857951e9d3dc728d76a9a046d7c3714bd9ccf4657e03cc88faa256d4b9d7739c39f5a014b488108ecb3d8913e92"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-OrderModule-ae1dab716eb1869d6e25e23cf7ad5d437121e857951e9d3dc728d76a9a046d7c3714bd9ccf4657e03cc88faa256d4b9d7739c39f5a014b488108ecb3d8913e92"' :
                                            'id="xs-controllers-links-module-OrderModule-ae1dab716eb1869d6e25e23cf7ad5d437121e857951e9d3dc728d76a9a046d7c3714bd9ccf4657e03cc88faa256d4b9d7739c39f5a014b488108ecb3d8913e92"' }>
                                            <li class="link">
                                                <a href="controllers/OrderController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >OrderController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/TariffController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TariffController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-OrderModule-ae1dab716eb1869d6e25e23cf7ad5d437121e857951e9d3dc728d76a9a046d7c3714bd9ccf4657e03cc88faa256d4b9d7739c39f5a014b488108ecb3d8913e92"' : 'data-bs-target="#xs-injectables-links-module-OrderModule-ae1dab716eb1869d6e25e23cf7ad5d437121e857951e9d3dc728d76a9a046d7c3714bd9ccf4657e03cc88faa256d4b9d7739c39f5a014b488108ecb3d8913e92"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-OrderModule-ae1dab716eb1869d6e25e23cf7ad5d437121e857951e9d3dc728d76a9a046d7c3714bd9ccf4657e03cc88faa256d4b9d7739c39f5a014b488108ecb3d8913e92"' :
                                        'id="xs-injectables-links-module-OrderModule-ae1dab716eb1869d6e25e23cf7ad5d437121e857951e9d3dc728d76a9a046d7c3714bd9ccf4657e03cc88faa256d4b9d7739c39f5a014b488108ecb3d8913e92"' }>
                                        <li class="link">
                                            <a href="injectables/OrderRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >OrderRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/OrderService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >OrderService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/TariffRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TariffRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/TariffService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TariffService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/ReviewModule.html" data-type="entity-link" >ReviewModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-ReviewModule-84498252da51ce995bc50890a9ebfd7e8961cb120f8c49c3817c336d597b8d5c16d0783bd1c4328f9a1c5645413662e796dc8b3ec5ab19b85d387eb3e95ba006"' : 'data-bs-target="#xs-controllers-links-module-ReviewModule-84498252da51ce995bc50890a9ebfd7e8961cb120f8c49c3817c336d597b8d5c16d0783bd1c4328f9a1c5645413662e796dc8b3ec5ab19b85d387eb3e95ba006"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-ReviewModule-84498252da51ce995bc50890a9ebfd7e8961cb120f8c49c3817c336d597b8d5c16d0783bd1c4328f9a1c5645413662e796dc8b3ec5ab19b85d387eb3e95ba006"' :
                                            'id="xs-controllers-links-module-ReviewModule-84498252da51ce995bc50890a9ebfd7e8961cb120f8c49c3817c336d597b8d5c16d0783bd1c4328f9a1c5645413662e796dc8b3ec5ab19b85d387eb3e95ba006"' }>
                                            <li class="link">
                                                <a href="controllers/ReviewController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ReviewController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-ReviewModule-84498252da51ce995bc50890a9ebfd7e8961cb120f8c49c3817c336d597b8d5c16d0783bd1c4328f9a1c5645413662e796dc8b3ec5ab19b85d387eb3e95ba006"' : 'data-bs-target="#xs-injectables-links-module-ReviewModule-84498252da51ce995bc50890a9ebfd7e8961cb120f8c49c3817c336d597b8d5c16d0783bd1c4328f9a1c5645413662e796dc8b3ec5ab19b85d387eb3e95ba006"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-ReviewModule-84498252da51ce995bc50890a9ebfd7e8961cb120f8c49c3817c336d597b8d5c16d0783bd1c4328f9a1c5645413662e796dc8b3ec5ab19b85d387eb3e95ba006"' :
                                        'id="xs-injectables-links-module-ReviewModule-84498252da51ce995bc50890a9ebfd7e8961cb120f8c49c3817c336d597b8d5c16d0783bd1c4328f9a1c5645413662e796dc8b3ec5ab19b85d387eb3e95ba006"' }>
                                        <li class="link">
                                            <a href="injectables/ClientReviewRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ClientReviewRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/ClientReviewService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ClientReviewService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/DriverReviewRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DriverReviewRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/DriverReviewService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DriverReviewService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/SupportModule.html" data-type="entity-link" >SupportModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-SupportModule-d1137eb67c31c1f2e55c106322640864c559ee2650850baeacd30f9c044b87e5fdccb59fe6ccfde24299756382ce788273a1667351f0fb7d1692647ad231b4db"' : 'data-bs-target="#xs-controllers-links-module-SupportModule-d1137eb67c31c1f2e55c106322640864c559ee2650850baeacd30f9c044b87e5fdccb59fe6ccfde24299756382ce788273a1667351f0fb7d1692647ad231b4db"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-SupportModule-d1137eb67c31c1f2e55c106322640864c559ee2650850baeacd30f9c044b87e5fdccb59fe6ccfde24299756382ce788273a1667351f0fb7d1692647ad231b4db"' :
                                            'id="xs-controllers-links-module-SupportModule-d1137eb67c31c1f2e55c106322640864c559ee2650850baeacd30f9c044b87e5fdccb59fe6ccfde24299756382ce788273a1667351f0fb7d1692647ad231b4db"' }>
                                            <li class="link">
                                                <a href="controllers/DispatcherController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DispatcherController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/SupportController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SupportController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-SupportModule-d1137eb67c31c1f2e55c106322640864c559ee2650850baeacd30f9c044b87e5fdccb59fe6ccfde24299756382ce788273a1667351f0fb7d1692647ad231b4db"' : 'data-bs-target="#xs-injectables-links-module-SupportModule-d1137eb67c31c1f2e55c106322640864c559ee2650850baeacd30f9c044b87e5fdccb59fe6ccfde24299756382ce788273a1667351f0fb7d1692647ad231b4db"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-SupportModule-d1137eb67c31c1f2e55c106322640864c559ee2650850baeacd30f9c044b87e5fdccb59fe6ccfde24299756382ce788273a1667351f0fb7d1692647ad231b4db"' :
                                        'id="xs-injectables-links-module-SupportModule-d1137eb67c31c1f2e55c106322640864c559ee2650850baeacd30f9c044b87e5fdccb59fe6ccfde24299756382ce788273a1667351f0fb7d1692647ad231b4db"' }>
                                        <li class="link">
                                            <a href="injectables/DispatcherRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DispatcherRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/DispatcherService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DispatcherService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/SupportMessageRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SupportMessageRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/SupportService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SupportService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/SupportTicketRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SupportTicketRepository</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UsersModule.html" data-type="entity-link" >UsersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UsersModule-b9aeec3ee860d2a6bbd044a9eb9af3d3e5ca9bc9dfbe28e11dfde66cf9030f80f6819aaf77168848b602d25ea87433c28bce1f2870d610a044c205bd99fe3cee"' : 'data-bs-target="#xs-controllers-links-module-UsersModule-b9aeec3ee860d2a6bbd044a9eb9af3d3e5ca9bc9dfbe28e11dfde66cf9030f80f6819aaf77168848b602d25ea87433c28bce1f2870d610a044c205bd99fe3cee"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UsersModule-b9aeec3ee860d2a6bbd044a9eb9af3d3e5ca9bc9dfbe28e11dfde66cf9030f80f6819aaf77168848b602d25ea87433c28bce1f2870d610a044c205bd99fe3cee"' :
                                            'id="xs-controllers-links-module-UsersModule-b9aeec3ee860d2a6bbd044a9eb9af3d3e5ca9bc9dfbe28e11dfde66cf9030f80f6819aaf77168848b602d25ea87433c28bce1f2870d610a044c205bd99fe3cee"' }>
                                            <li class="link">
                                                <a href="controllers/UsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UsersModule-b9aeec3ee860d2a6bbd044a9eb9af3d3e5ca9bc9dfbe28e11dfde66cf9030f80f6819aaf77168848b602d25ea87433c28bce1f2870d610a044c205bd99fe3cee"' : 'data-bs-target="#xs-injectables-links-module-UsersModule-b9aeec3ee860d2a6bbd044a9eb9af3d3e5ca9bc9dfbe28e11dfde66cf9030f80f6819aaf77168848b602d25ea87433c28bce1f2870d610a044c205bd99fe3cee"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UsersModule-b9aeec3ee860d2a6bbd044a9eb9af3d3e5ca9bc9dfbe28e11dfde66cf9030f80f6819aaf77168848b602d25ea87433c28bce1f2870d610a044c205bd99fe3cee"' :
                                        'id="xs-injectables-links-module-UsersModule-b9aeec3ee860d2a6bbd044a9eb9af3d3e5ca9bc9dfbe28e11dfde66cf9030f80f6819aaf77168848b602d25ea87433c28bce1f2870d610a044c205bd99fe3cee"' }>
                                        <li class="link">
                                            <a href="injectables/UsersRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/UsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UtilsModule.html" data-type="entity-link" >UtilsModule</a>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UtilsModule-f5d8c5c1b3817626741e508373c8a5b170961a860370abd10f61d84d85314bcae5603a679c292b4e043de887d8d5a0c8904821112cac3e566229d399966c5a22"' : 'data-bs-target="#xs-injectables-links-module-UtilsModule-f5d8c5c1b3817626741e508373c8a5b170961a860370abd10f61d84d85314bcae5603a679c292b4e043de887d8d5a0c8904821112cac3e566229d399966c5a22"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UtilsModule-f5d8c5c1b3817626741e508373c8a5b170961a860370abd10f61d84d85314bcae5603a679c292b4e043de887d8d5a0c8904821112cac3e566229d399966c5a22"' :
                                        'id="xs-injectables-links-module-UtilsModule-f5d8c5c1b3817626741e508373c8a5b170961a860370abd10f61d84d85314bcae5603a679c292b4e043de887d8d5a0c8904821112cac3e566229d399966c5a22"' }>
                                        <li class="link">
                                            <a href="injectables/GeopositionService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >GeopositionService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/RedisCacheService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RedisCacheService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/WalletModule.html" data-type="entity-link" >WalletModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-WalletModule-4318e04ea013ca2e45c2ee6324f73447398156b4146cfc35ef8e685f4c6095af16d4bdc98e3e72af063dfcdc1120c6834d475decd9ccbf90c4094cc6337a68da"' : 'data-bs-target="#xs-controllers-links-module-WalletModule-4318e04ea013ca2e45c2ee6324f73447398156b4146cfc35ef8e685f4c6095af16d4bdc98e3e72af063dfcdc1120c6834d475decd9ccbf90c4094cc6337a68da"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-WalletModule-4318e04ea013ca2e45c2ee6324f73447398156b4146cfc35ef8e685f4c6095af16d4bdc98e3e72af063dfcdc1120c6834d475decd9ccbf90c4094cc6337a68da"' :
                                            'id="xs-controllers-links-module-WalletModule-4318e04ea013ca2e45c2ee6324f73447398156b4146cfc35ef8e685f4c6095af16d4bdc98e3e72af063dfcdc1120c6834d475decd9ccbf90c4094cc6337a68da"' }>
                                            <li class="link">
                                                <a href="controllers/TransactionController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TransactionController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/WalletController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >WalletController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-WalletModule-4318e04ea013ca2e45c2ee6324f73447398156b4146cfc35ef8e685f4c6095af16d4bdc98e3e72af063dfcdc1120c6834d475decd9ccbf90c4094cc6337a68da"' : 'data-bs-target="#xs-injectables-links-module-WalletModule-4318e04ea013ca2e45c2ee6324f73447398156b4146cfc35ef8e685f4c6095af16d4bdc98e3e72af063dfcdc1120c6834d475decd9ccbf90c4094cc6337a68da"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-WalletModule-4318e04ea013ca2e45c2ee6324f73447398156b4146cfc35ef8e685f4c6095af16d4bdc98e3e72af063dfcdc1120c6834d475decd9ccbf90c4094cc6337a68da"' :
                                        'id="xs-injectables-links-module-WalletModule-4318e04ea013ca2e45c2ee6324f73447398156b4146cfc35ef8e685f4c6095af16d4bdc98e3e72af063dfcdc1120c6834d475decd9ccbf90c4094cc6337a68da"' }>
                                        <li class="link">
                                            <a href="injectables/TransactionRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TransactionRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/TransactionService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TransactionService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/WalletRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >WalletRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/WalletService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >WalletService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#controllers-links"' :
                                'data-bs-target="#xs-controllers-links"' }>
                                <span class="icon ion-md-swap"></span>
                                <span>Controllers</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="controllers-links"' : 'id="xs-controllers-links"' }>
                                <li class="link">
                                    <a href="controllers/AppController.html" data-type="entity-link" >AppController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/AuthController.html" data-type="entity-link" >AuthController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/BankCardController.html" data-type="entity-link" >BankCardController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/CarController.html" data-type="entity-link" >CarController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/ClientController.html" data-type="entity-link" >ClientController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/DispatcherController.html" data-type="entity-link" >DispatcherController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/DriverController.html" data-type="entity-link" >DriverController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/OrderController.html" data-type="entity-link" >OrderController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/ReviewController.html" data-type="entity-link" >ReviewController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/SupportController.html" data-type="entity-link" >SupportController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/TariffController.html" data-type="entity-link" >TariffController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/TransactionController.html" data-type="entity-link" >TransactionController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/UsersController.html" data-type="entity-link" >UsersController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/WalletController.html" data-type="entity-link" >WalletController</a>
                                </li>
                            </ul>
                        </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#entities-links"' :
                                'data-bs-target="#xs-entities-links"' }>
                                <span class="icon ion-ios-apps"></span>
                                <span>Entities</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="entities-links"' : 'id="xs-entities-links"' }>
                                <li class="link">
                                    <a href="entities/BankCard.html" data-type="entity-link" >BankCard</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Car.html" data-type="entity-link" >Car</a>
                                </li>
                                <li class="link">
                                    <a href="entities/CarType.html" data-type="entity-link" >CarType</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Client.html" data-type="entity-link" >Client</a>
                                </li>
                                <li class="link">
                                    <a href="entities/ClientReview.html" data-type="entity-link" >ClientReview</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Dispatcher.html" data-type="entity-link" >Dispatcher</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Dispatcher-1.html" data-type="entity-link" >Dispatcher</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Driver.html" data-type="entity-link" >Driver</a>
                                </li>
                                <li class="link">
                                    <a href="entities/DriverReview.html" data-type="entity-link" >DriverReview</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Geoposition.html" data-type="entity-link" >Geoposition</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Message.html" data-type="entity-link" >Message</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Order.html" data-type="entity-link" >Order</a>
                                </li>
                                <li class="link">
                                    <a href="entities/SupportMessage.html" data-type="entity-link" >SupportMessage</a>
                                </li>
                                <li class="link">
                                    <a href="entities/SupportTicket.html" data-type="entity-link" >SupportTicket</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Tariff.html" data-type="entity-link" >Tariff</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Transaction_.html" data-type="entity-link" >Transaction_</a>
                                </li>
                                <li class="link">
                                    <a href="entities/User.html" data-type="entity-link" >User</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Wallet.html" data-type="entity-link" >Wallet</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/AddedAttrNaneForTariff1781536283969.html" data-type="entity-link" >AddedAttrNaneForTariff1781536283969</a>
                            </li>
                            <li class="link">
                                <a href="classes/AddedAttrStatusForDispatcher1782247664058.html" data-type="entity-link" >AddedAttrStatusForDispatcher1782247664058</a>
                            </li>
                            <li class="link">
                                <a href="classes/AddedDefaultValueRatingForClient1781605087968.html" data-type="entity-link" >AddedDefaultValueRatingForClient1781605087968</a>
                            </li>
                            <li class="link">
                                <a href="classes/AddedDriverRelationForTableOrder1781647381533.html" data-type="entity-link" >AddedDriverRelationForTableOrder1781647381533</a>
                            </li>
                            <li class="link">
                                <a href="classes/AddedShakeCasesForTables1781465681635.html" data-type="entity-link" >AddedShakeCasesForTables1781465681635</a>
                            </li>
                            <li class="link">
                                <a href="classes/AddedTimeCheckColumnsForOrder1781650030157.html" data-type="entity-link" >AddedTimeCheckColumnsForOrder1781650030157</a>
                            </li>
                            <li class="link">
                                <a href="classes/AddedUserRelationForDriver1781635290717.html" data-type="entity-link" >AddedUserRelationForDriver1781635290717</a>
                            </li>
                            <li class="link">
                                <a href="classes/ChangedAttrTypeForClient1782154196103.html" data-type="entity-link" >ChangedAttrTypeForClient1782154196103</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateBankCardDto.html" data-type="entity-link" >CreateBankCardDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateCarDto.html" data-type="entity-link" >CreateCarDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateClientDto.html" data-type="entity-link" >CreateClientDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateClientDto-1.html" data-type="entity-link" >CreateClientDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatedClientReview1782153137780.html" data-type="entity-link" >CreatedClientReview1782153137780</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateDispatcherDto.html" data-type="entity-link" >CreateDispatcherDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateDriverDto.html" data-type="entity-link" >CreateDriverDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatedSupportEntities1781727276960.html" data-type="entity-link" >CreatedSupportEntities1781727276960</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatedUserAndClient1779034552767.html" data-type="entity-link" >CreatedUserAndClient1779034552767</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatedWalletAndTransactionsEntities1781714336289.html" data-type="entity-link" >CreatedWalletAndTransactionsEntities1781714336289</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateOrderDto.html" data-type="entity-link" >CreateOrderDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateReviewDto.html" data-type="entity-link" >CreateReviewDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateTariffDto.html" data-type="entity-link" >CreateTariffDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateTicketDto.html" data-type="entity-link" >CreateTicketDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateTransactionDto.html" data-type="entity-link" >CreateTransactionDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateWaitingFineTrigger1719000000000.html" data-type="entity-link" >CreateWaitingFineTrigger1719000000000</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateWalletDto.html" data-type="entity-link" >CreateWalletDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/FixUserColumnNames1781185477271.html" data-type="entity-link" >FixUserColumnNames1781185477271</a>
                            </li>
                            <li class="link">
                                <a href="classes/GeopositionGateway.html" data-type="entity-link" >GeopositionGateway</a>
                            </li>
                            <li class="link">
                                <a href="classes/ICreateDriverDbInput.html" data-type="entity-link" >ICreateDriverDbInput</a>
                            </li>
                            <li class="link">
                                <a href="classes/SendMessageDto.html" data-type="entity-link" >SendMessageDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/SignInDto.html" data-type="entity-link" >SignInDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/SupportGateway.html" data-type="entity-link" >SupportGateway</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateCarDto.html" data-type="entity-link" >UpdateCarDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateCarStatusDto.html" data-type="entity-link" >UpdateCarStatusDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdatedDefaultValueForDriver1781635542375.html" data-type="entity-link" >UpdatedDefaultValueForDriver1781635542375</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateDriverStatusDto.html" data-type="entity-link" >UpdateDriverStatusDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdatedShakeCaseInsteadOfCamelCaseForCar1781645052953.html" data-type="entity-link" >UpdatedShakeCaseInsteadOfCamelCaseForCar1781645052953</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdatedSupportModuleEntities1782205076747.html" data-type="entity-link" >UpdatedSupportModuleEntities1782205076747</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateGeopositionDto.html" data-type="entity-link" >UpdateGeopositionDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateOrderStatusDto.html" data-type="entity-link" >UpdateOrderStatusDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdatePayMethodDto.html" data-type="entity-link" >UpdatePayMethodDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateTables1782160369799.html" data-type="entity-link" >UpdateTables1782160369799</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateTicketStatusDto.html" data-type="entity-link" >UpdateTicketStatusDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateWalletDto.html" data-type="entity-link" >UpdateWalletDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/YourMigrationName1781215714203.html" data-type="entity-link" >YourMigrationName1781215714203</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AppService.html" data-type="entity-link" >AppService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthRepository.html" data-type="entity-link" >AuthRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BankCardRepository.html" data-type="entity-link" >BankCardRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BankCardService.html" data-type="entity-link" >BankCardService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CarRepository.html" data-type="entity-link" >CarRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CarService.html" data-type="entity-link" >CarService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CarTypeRepository.html" data-type="entity-link" >CarTypeRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ClientRepository.html" data-type="entity-link" >ClientRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ClientReviewRepository.html" data-type="entity-link" >ClientReviewRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ClientReviewService.html" data-type="entity-link" >ClientReviewService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ClientService.html" data-type="entity-link" >ClientService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DispatcherRepository.html" data-type="entity-link" >DispatcherRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DispatcherService.html" data-type="entity-link" >DispatcherService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DriverRepository.html" data-type="entity-link" >DriverRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DriverReviewRepository.html" data-type="entity-link" >DriverReviewRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DriverReviewService.html" data-type="entity-link" >DriverReviewService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DriverService.html" data-type="entity-link" >DriverService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/GeopositionRepository.html" data-type="entity-link" >GeopositionRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/GeopositionService.html" data-type="entity-link" >GeopositionService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/NotificationService.html" data-type="entity-link" >NotificationService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/OrderRepository.html" data-type="entity-link" >OrderRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/OrderService.html" data-type="entity-link" >OrderService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RedisCacheService.html" data-type="entity-link" >RedisCacheService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SupportMessageRepository.html" data-type="entity-link" >SupportMessageRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SupportService.html" data-type="entity-link" >SupportService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SupportTicketRepository.html" data-type="entity-link" >SupportTicketRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TariffRepository.html" data-type="entity-link" >TariffRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TariffService.html" data-type="entity-link" >TariffService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TransactionRepository.html" data-type="entity-link" >TransactionRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TransactionService.html" data-type="entity-link" >TransactionService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UsersRepository.html" data-type="entity-link" >UsersRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UsersService.html" data-type="entity-link" >UsersService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/WalletRepository.html" data-type="entity-link" >WalletRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/WalletService.html" data-type="entity-link" >WalletService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#guards-links"' :
                            'data-bs-target="#xs-guards-links"' }>
                            <span class="icon ion-ios-lock"></span>
                            <span>Guards</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="guards-links"' : 'id="xs-guards-links"' }>
                            <li class="link">
                                <a href="guards/AuthGuard.html" data-type="entity-link" >AuthGuard</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/ICreateCarDbInput.html" data-type="entity-link" >ICreateCarDbInput</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ICreateClientDbInput.html" data-type="entity-link" >ICreateClientDbInput</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ICreateDriverDbInput.html" data-type="entity-link" >ICreateDriverDbInput</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ICreateMessageDbInput.html" data-type="entity-link" >ICreateMessageDbInput</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ICreateOrderDbInput.html" data-type="entity-link" >ICreateOrderDbInput</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ICreateTicketDbInput.html" data-type="entity-link" >ICreateTicketDbInput</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ICreateTransactionDbInput.html" data-type="entity-link" >ICreateTransactionDbInput</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ICreateWalletDbInput.html" data-type="entity-link" >ICreateWalletDbInput</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IDriverFoundEvent.html" data-type="entity-link" >IDriverFoundEvent</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ISaveUserResponse.html" data-type="entity-link" >ISaveUserResponse</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IUpdateGeopositionDbInput.html" data-type="entity-link" >IUpdateGeopositionDbInput</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/OrderNotificationData.html" data-type="entity-link" >OrderNotificationData</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});