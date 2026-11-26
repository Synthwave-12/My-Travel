import '@servicenow/sdk/global';
import { Table, Role, IntegerColumn, DateColumn, Acl } from '@servicenow/sdk/core';

/*  |======================================================|
    |==================  ROLES  ===========================|
    |======================================================|    */
Role({
    name: "x_2325624_mytravel.travel_admin",
    description: "Travel admins have full access to the My travel app to view, update, and delete all requests. They can also configure My Travel system properties.",
    containsRoles: ["x_2325624_mytravel.travel_agent"]
});

Role({
    name: "x_2325624_mytravel.travel_agent",
    description: "Travel agents can view and manage all Travel Request and related records.",
    containsRoles: ["x_2325624_mytravel.travel_booker"]
});

Role({
    name: "x_2325624_mytravel.travel_booker",
    description: "Travellers can submit new travel requests, and view travel requests they have created or created by someone else, but they are a traveller."
});

/*  |======================================================|
    |==================  TABLES  ==========================|
    |======================================================|    */
export const x_2325624_mytravel_travel_requests = Table({
    name:       "x_2325624_mytravel_travel_requests",
    label:      "Travel Request",
    extends:    "task",
    schema: {
        security_risk: IntegerColumn({
            label: "Security Risk",
            default: 0,
            dropdown: "dropdown_without_none",
            choices: {
                0: {label: "0 - Not Assessed", sequence: 10},
                1: {label: "1 - Negligable", sequence: 20},
                2: {label: "2 - Low Risk", sequence: 30},
                3: {label: "3 - Moderate Risk", sequence: 40},
                4: {label: "4 - High Risk", sequence: 50},
                5: {label: "5 - Extreme Risk", sequence: 60}
            }
        }),
        health_risk: IntegerColumn({
            label: "Health Risk",
            default: 0,
            dropdown: "dropdown_without_none",
            choices: {
                0: {label: "0 - Not Assessed", sequence: 10},
                1: {label: "1 - Negligable", sequence: 20},
                2: {label: "2 - Low Risk", sequence: 30},
                3: {label: "3 - Moderate Risk", sequence: 40},
                4: {label: "4 - High Risk", sequence: 50},
                5: {label: "5 - Extreme Risk", sequence: 60}
            }
        }),
        overall_risk: IntegerColumn({
            label: "Overall Risk",
            default: 0,
            dropdown: "dropdown_without_none",
            choices: {
                0: {label: "0 - Not Assessed", sequence: 10},
                1: {label: "1 - Negligable", sequence: 20},
                2: {label: "2 - Low Risk", sequence: 30},
                3: {label: "3 - Moderate Risk", sequence: 40},
                4: {label: "4 - High Risk", sequence: 50},
                5: {label: "5 - Extreme Risk", sequence: 60}
            }
        }),
        departure_date: DateColumn({
            label: "Departure Date"
        }),
        return_date: DateColumn({
            label: "Return Date"
        })

    },
    accessibleFrom: "public",
    actions: {
        read: false,
        update: false,
        delete: false,
        create: false
    },
    allowClientScripts: false,
    allowConfiguration: false,
    allowNewFields: false,
    allowUiActions: false,
    allowWebServiceAccess: false,
    audit: true,
    autoNumber: {
        number: 0,
        numberOfDigits: 7,
        prefix: "TREQ"
    }
});

/*  |======================================================|
    |===================  ACLs  ===========================|
    |======================================================|    */

