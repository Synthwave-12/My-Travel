import { default_view, List } from '@servicenow/sdk/core'

List({
    table: 'x_2325624_mytravel_destination',
    view: default_view,
    columns: [
        'name',
        'active',
        'cmn_location_type',
        'parent',
        'destination_country_code',
        'destination_risk_level',
        'raw_risk_score',
        'sys_updated_on',
    ],
})
