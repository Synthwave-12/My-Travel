/*  |***************************************************************************************************|
    |*                              Traveller table and related metadata                          *|
    |***************************************************************************************************| */
import '@servicenow/sdk/global';
import {Table, BooleanColumn, IntegerColumn, Acl} from "@servicenow/sdk/core";
import {tadmin_role} from "./common.now.ts";
        
/*  |***********************************|-----------------|*********************************************|
    |***********************************| TABLE & COLUMNS |*********************************************|
    |***********************************|-----------------|*********************************************| */

export const x_2325624_mytravel_destination = Table({
    name:       "x_2325624_mytravel_destination",
    label:      "Travel Destination",
    extends:    "cmn_location",
    extensible: false,
    schema: {
        active: BooleanColumn({
            label: "Active",
            default: true,
        }),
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
    audit: true
});

/*  |****************************************|------|*************************************************|
    |****************************************| ACLs |*************************************************|
    |****************************************|------|*************************************************| */

Acl({
    $id: Now.ID["destination_admin_create"],
    type: "record",
    table: "x_2325624_mytravel_destination",
    operation: "create",
    active: true,
    adminOverrides: true,
    decisionType: "allow",
    description: "Travel Admins can create destination records",
    roles: [tadmin_role]
});
Acl({
    $id: Now.ID["destination_admin_read"],
    type: "record",
    table: "x_2325624_mytravel_destination",
    operation: "read",
    active: true,
    adminOverrides: true,
    decisionType: "allow",
    description: "Internal users can read destination records",
    roles: ["snc_internal"]
});
Acl({
    $id: Now.ID["destination_admin_update"],
    type: "record",
    table: "x_2325624_mytravel_destination",
    operation: "update",
    active: true,
    adminOverrides: true,
    decisionType: "allow",
    description: "Travel Admins can update travel destination records",
    roles: [tadmin_role]
});
Acl({
    $id: Now.ID["destination_admin_delete"],
    type: "record",
    table: "x_2325624_mytravel_destination",
    operation: "delete",
    active: true,
    adminOverrides: true,
    decisionType: "allow",
    description: "Travel Admins can delete destination records",
    roles: [tadmin_role]
});