/*  |***************************************************************************************************|
    |*                              Travel Request table and related metadata                          *|
    |***************************************************************************************************| */
import '@servicenow/sdk/global';
import {Table, DateColumn, Acl} from "@servicenow/sdk/core";
import {tadmin_role, tagent_role} from "./common.now.ts";

/*  |***********************************|-----------------|*********************************************|
    |***********************************| TABLE & COLUMNS |*********************************************|
    |***********************************|-----------------|*********************************************| */

export const x_2325624_mytravel_travel_request = Table({
    name:       "x_2325624_mytravel_travel_request",
    label:      "Travel Request",
    extends:    "task",
    extensible: false,
    schema: {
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
    },
    display: "number"
});

/*  |****************************************|------|*************************************************|
    |****************************************| ACLs |*************************************************|
    |****************************************|------|*************************************************| */

Acl({
    $id: Now.ID["treq_create"],
    type: "record",
    table: "x_2325624_mytravel_travel_request",
    operation: "create",
    active: true,
    adminOverrides: true,
    decisionType: "allow",
    description: "Internal users can create new Travel Request records",
    roles: ["snc_internal"]
});
Acl({
    $id: Now.ID["treq_read_all"],
    type: "record",
    table: "x_2325624_mytravel_travel_request",
    operation: "read",
    active: true,
    adminOverrides: true,
    decisionType: "allow",
    description: "Travel Admins and Travel Agents can read all Travel Request records",
    roles: [tadmin_role, tagent_role]
});
Acl({
    $id: Now.ID["treq_read_own"],
    type: "record",
    table: "x_2325624_mytravel_travel_request",
    operation: "read",
    active: true,
    adminOverrides: true,
    decisionType: "allow",
    description: "You can read a Travel Request record if you are an internal user opened it.",
    roles: ["snc_internal"],
    condition: "opened_by=javascript:gs.getUserID()^EQ"
});
Acl({
    $id: Now.ID["treq_update_all"],
    type: "record",
    table: "x_2325624_mytravel_travel_request",
    operation: "update",
    active: true,
    adminOverrides: true,
    decisionType: "allow",
    description: "Travel Admins and Travel Agents can update Request records",
    roles: [tadmin_role, tagent_role]
});
Acl({
    $id: Now.ID["treq_admin_delete"],
    type: "record",
    table: "x_2325624_mytravel_travel_request",
    operation: "delete",
    active: true,
    adminOverrides: true,
    decisionType: "allow",
    description: "Travel Admins can delete Travel Request records",
    roles: [tadmin_role]
});