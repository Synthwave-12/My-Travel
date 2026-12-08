/*  |***************************************************************************************************|
    |*                              Destination table and related metadata                             *|
    |***************************************************************************************************| */
import '@servicenow/sdk/global'
import { Table, BooleanColumn, DecimalColumn, IntegerColumn, ReferenceColumn, Acl, Record, BusinessRule } from '@servicenow/sdk/core'
import { tadmin_role } from './common.now.ts'
import { calculateDestinationRisk } from '../server/riskUtils.ts'

/*  |***********************************|-----------------|*********************************************|
    |***********************************| TABLE & COLUMNS |*********************************************|
    |***********************************|-----------------|*********************************************| */

export const x_2325624_mytravel_destination = Table({
    name: 'x_2325624_mytravel_destination',
    label: 'Travel Destination',
    extends: 'cmn_location',
    extensible: false,
    schema: {
        active: BooleanColumn({
            label: 'Active',
            default: true,
            maxLength: 40,
        }),
        destination_risk_level: IntegerColumn({
            label: 'Destination Risk Level',
            dropdown: 'dropdown_without_none',
            default: 0,
            choices: {
                0: { label: '0 - Not Assessed', sequence: 10 },
                1: { label: '1 - Negligible', sequence: 20 },
                2: { label: '2 - Low', sequence: 30 },
                3: { label: '3 - Moderate', sequence: 40 },
                4: { label: '4 - High', sequence: 50 },
                5: { label: '5 - Extreme', sequence: 60 },
            },
            maxLength: 40,
            readOnly: true,
            readOnlyOption: "display_read_only"
        }),
        raw_risk_score: DecimalColumn({
            label: "Raw Risk Score",
            default: 0,
            maxLength: 15,
        }),
        destination_country_code: ReferenceColumn({
            label: "Destination Country Code",
            referenceTable: "core_country",
            useReferenceQualifier: "simple",
            referenceQualCondition: "active=true^EQ"
        })
    },
    accessibleFrom: 'public',
    actions: {
        read: false,
        update: false,
        delete: false,
        create: false,
    },
    allowClientScripts: false,
    allowConfiguration: false,
    allowNewFields: false,
    allowUiActions: false,
    allowWebServiceAccess: false,
    audit: true,
    dbObjectId: true,
})

/*  |****************************************|------|*************************************************|
    |****************************************| ACLs |*************************************************|
    |****************************************|------|*************************************************| */

Acl({
    $id: Now.ID['destination_admin_create'],
    type: 'record',
    table: 'x_2325624_mytravel_destination',
    operation: 'create',
    active: true,
    adminOverrides: true,
    decisionType: 'allow',
    description: 'Travel Admins can create destination records',
    roles: [tadmin_role],
})
Acl({
    $id: Now.ID['destination_admin_read'],
    type: 'record',
    table: 'x_2325624_mytravel_destination',
    operation: 'read',
    active: true,
    adminOverrides: true,
    decisionType: 'allow',
    description: 'Internal users can read destination records',
    roles: ['snc_internal'],
})
Acl({
    $id: Now.ID['destination_admin_update'],
    type: 'record',
    table: 'x_2325624_mytravel_destination',
    operation: 'update',
    active: true,
    adminOverrides: true,
    decisionType: 'allow',
    description: 'Travel Admins can update travel destination records',
    roles: [tadmin_role],
})
Acl({
    $id: Now.ID['destination_admin_delete'],
    type: 'record',
    table: 'x_2325624_mytravel_destination',
    operation: 'delete',
    active: true,
    adminOverrides: true,
    decisionType: 'allow',
    description: 'Travel Admins can delete destination records',
    roles: [tadmin_role],
})

/*  |***********************************|----------------|***************************************************|
    |***********************************| BUSINESS RULES |***************************************************|
    |***********************************|----------------|***************************************************| */
BusinessRule({
    $id: Now.ID['23b1f94983c55f10383ac7c6feaad398'],
    name: 'Calculate Destination Risk Level',
    table: 'x_2325624_mytravel_destination',
    when: 'before',
    action: ['update', 'insert'],
    filterCondition: 'raw_risk_scoreVALCHANGES^EQ',
    description:
`Calculates the correct destination risk level for the destination based on the raw risk score which has been ingested from the travel risk provider:
Raw risk score of exactly 0                         : Destination risk level of 0
Raw risk score greater than 0 but lower than 1.5    : Destination risk level of 1
Raw risk score => 1.5 && < 2.5                      : Destination risk level of 2
Raw risk score => 2.5 && < 3.5                      : Destination risk level of 3
Raw risk score => 3.5 && < 4.5                      : Destination risk level of 4
Raw risk score => 4.5                               : Destination risk level of 5`,
    script: calculateDestinationRisk
})

/*  |**********************************|-------------------|*************************************************|
    |**********************************| SYS_DOCUMENTATION |*************************************************|
    |**********************************|-------------------|*************************************************| */
Record({
    $id: Now.ID['788257817e434d78801f2a62be620ea5'],
    table: 'sys_documentation',
    data: {
        name: 'x_2325624_mytravel_destination',
        element: 'risk_level',
        label: 'Destination Risk Level',
        plural: 'Destination Risk Levels',
        language: 'en',
        advanced: true
    },
})
