import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '82c6a59f82824728b8d4cda63cdbd701'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '2de475dd8a73443884b623f6b0fc1242'
                        deleted: true
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '961ee89ef61c4e5bbea489c54e505f1d'
                        deleted: true
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'e5ba0fc78a5d464f844fe48d0c01c807'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '0a4e1373e65d4cb38938cfab97184f20'
                    }
                }
                composite: [
                    {
                        table: 'sys_choice'
                        id: '0038bbba4d504badbe96bc0e66454d56'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'health_risk'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '01fd089bf0004c48be69ac7f6e2582af'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'overall_risk'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0631619a23a54604875f1309b950ada9'
                        deleted: true
                        key: {
                            name: 'cmn_location'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '06f2db8d4a104fd7b58c96f75dbb7a68'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'health_risk'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '07da85c465ac4d42aebca3ba846c008a'
                        key: {
                            name: 'x_2325624_mytravel.travel_admin'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '099ddee762804f879d60a3f7db5a7e42'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'health_risk'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0ab07f4a917949068d20a5e9340f32a1'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'security_risk'
                            value: '5'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0c202d7576494643bab42405ce831456'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'security_risk'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0c46997f60664377a9e71c3742f23a35'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0d8986a5f10443fb82b95286b797d1c0'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'overall_risk'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '15ac2571c5694f9ebf6ccbfa4d45a25d'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'security_risk'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '16e317a02b46468e82141663f4dcd88b'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'overall_risk'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '17b068466a2d41d098b844de2ad9dcf8'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'overall_risk'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1bb2f24bff694f84ad9622a35222ea95'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'health_risk'
                            value: '0'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1e7554acf1b84b549a3c9052e01ee291'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'overall_risk'
                            value: '0'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '241022b08bbf462699917611f21afae7'
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'departure_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '254a230404004e44a8e304d636919ca6'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'overall_risk'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '26fecebaef134bf492c756e857a7875c'
                        key: {
                            name: 'x_2325624_mytravel.travel_booker'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '2703519aad0b4bdeaaf8a6e635a74f24'
                        deleted: true
                        key: {
                            name: 'cmn_location'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '27660e7ff5584ec09655c47894ee2f11'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'health_risk'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '285561ff679348c7bee4bcecf69f596e'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'overall_risk'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '328b987ec06e490197198920ad173ab6'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'security_risk'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '33154c0b014b4920b5ba4065602034cf'
                        key: {
                            name: 'x_2325624_mytravel_traveller'
                            element: 'traveller'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '382e04f4a3134fec837066dcf7eba68e'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'health_risk'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '38d7e5b51acb45aabb3ec71367cbb372'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'security_risk'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3b40a5a7ff554353a53e61be4302fb47'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'overall_risk'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '3b9fecd153ae4f4fbc5a36299c4418ba'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3baf0cee31f045599789d868d9965444'
                        key: {
                            name: 'x_2325624_mytravel_traveller'
                            element: 'home_country'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3e6663727a754ada9e047f8831c8fb08'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'health_risk'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '412f2e7c4b274682ac7ccb7371321dd7'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4203c045a01b4d1aa4e11283592ee544'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'overall_risk'
                            value: '0'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '420fa7e83f6549ee9dbc69fee120ae3a'
                        key: {
                            name: 'x_2325624_mytravel_traveller'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4f25bda15b9a494490c781e706469a6d'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '58fe44055e3a4dea8df3feb54cec197c'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'overall_risk'
                            value: '5'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '59ab43ffd3484b6993889f6484bc6fa1'
                        key: {
                            role: {
                                id: '07da85c465ac4d42aebca3ba846c008a'
                                key: {
                                    name: 'x_2325624_mytravel.travel_admin'
                                }
                            }
                            contains: {
                                id: 'b16e2727c4af44d28921f3071e32f03d'
                                key: {
                                    name: 'x_2325624_mytravel.travel_agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5b1e9a62bc874fd09cb617ae42b8cc28'
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'departure_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5e719ea2f74144919c1143868bd41dd5'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'security_risk'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5e89e61f4898416ab98ddb4f31ff3a8c'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'security_risk'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5e907aa770174dfaa59bb47d8c7f957b'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'security_risk'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5f5fcc7c68474d228a7afe0184a64eb0'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'security_risk'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '5ff864a2639645779f9eac403149cec1'
                        key: {
                            role: {
                                id: '9b82b57ce61947409dbc134aa9c7b3c9'
                                key: {
                                    name: 'x_2325624_mytravel.travel_agent'
                                }
                            }
                            contains: {
                                id: '8f5f0cc7852f4f5482d6492fe147def3'
                                key: {
                                    name: 'x_2325624_mytravel.travel_booker'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '64fa016d90ae42fa923a01b82f333b32'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'security_risk'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '67e8010912f74f67ad385d76221d6298'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'health_risk'
                            value: '5'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '69c23ebea5f44529829980c7bff9cff4'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'health_risk'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6dc7b519aa96415c83d648727c307286'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'overall_risk'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6df07e6868c743b684ff9d6d852246f9'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'health_risk'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '74b8670c16d04a2d997f80e0eea1dc9d'
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79c21b6093b643a991d9f330f929c454'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'security_risk'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7e22c576f1bf4cd1b8d438cab525529e'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'health_risk'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '83d2e9bec5854fc0a8cc3658435e7ad6'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'security_risk'
                            value: '0'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '841a07d36cff44dfa6510b6ed28eb740'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'health_risk'
                            value: '5'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '872bfed8780748069dc53629391ae15b'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'security_risk'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '8bbd1e67e5414672a0c52d19ee830123'
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8f87b1a03bff48f5b32f69e606ae0ce5'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'overall_risk'
                            value: '5'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '90f598a1419943bfba7a21ec3d600614'
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'return_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '90f5f190dd2d4bb29ee9bafb55e3d868'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'health_risk'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '946ac581f6cd481a862f66cd74001c00'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'health_risk'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '98500d91051c46dbafa4c0e253dd834f'
                        deleted: true
                        key: {
                            name: 'cmn_location'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9a9f109c493a407aa1bd2e785af727ef'
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'return_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '9b82b57ce61947409dbc134aa9c7b3c9'
                        key: {
                            name: 'x_2325624_mytravel.travel_agent'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '9e4e2479b5fa4f9184e20d270920684c'
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a6c187ac40844824b7411f3ba22e136c'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'security_risk'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'aa66ebd13ddb489bad538f46fb1fc24b'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'health_risk'
                            value: '0'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ad3cf95bafdd4fdeafb85300f1730ccc'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'security_risk'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b2b6e31fb352474a827338a13dc65301'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'overall_risk'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b2d2d973f7a14e8e805a703ec9a719b2'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'security_risk'
                            value: '0'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b98bc0d420544dbfa87787a5bfdc9f86'
                        key: {
                            name: 'x_2325624_mytravel_traveller'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b9b89a8bbd564eca91040a9b0fa5f30c'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'overall_risk'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bec5311b5d164c3fbb5be90f6cd352f2'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'security_risk'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'bf499907f0b54ec7beb48b0a10b50930'
                        key: {
                            category: 'x_2325624_mytravel_travel_request'
                            prefix: 'TREQ'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'caabd131f3e2480996babd8f337761d7'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'health_risk'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cabe20f141084a39bd0d74fe4d93e4b2'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'health_risk'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cc2b66fbbd504b34965ac74f37b50c0f'
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cd1cbd527bf34b269a586cefc7b94bd1'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'overall_risk'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd08c3bf2744746f59dbd651f9c9e4336'
                        key: {
                            name: 'x_2325624_mytravel_traveller'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd6e4b8ff0b6e4783a7b8c42d26ed51cd'
                        key: {
                            name: 'x_2325624_mytravel_traveller'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'da2fa73eba0e41a2b30918d8e412d3b6'
                        key: {
                            name: 'x_2325624_mytravel_traveller'
                            element: 'traveller'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'e1fbb106947844a6b22da2464553d224'
                        deleted: true
                        key: {
                            name: 'cmn_location'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ee8740c5afc940189d87db6da836a852'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'overall_risk'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f37749c5bdce4272b394dbf65acc27e8'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'overall_risk'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f9562950f2134abc9db5037d0d7716a3'
                        key: {
                            name: 'x_2325624_mytravel_traveller'
                            element: 'home_country'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fc9130dce22e431586ac573f63d7f66b'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'overall_risk'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fd0e301bfd614f4db52e231a805659ab'
                        deleted: true
                        key: {
                            name: 'x_2325624_mytravel_travel_request'
                            element: 'health_risk'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ff12d07f12bc4d7f96e428f769c7814f'
                        key: {
                            name: 'x_2325624_mytravel_destination'
                            element: 'security_risk'
                            value: '5'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                ]
            }
        }
    }
}
