/*  |***************************************************************************************************|
    |*                Contains common / shared components that span the breadth of the app             *|
    |***************************************************************************************************| */

import '@servicenow/sdk/global';
import { Role} from '@servicenow/sdk/core';

/*  |****************************************|-------|**************************************************|
    |****************************************| ROLES |**************************************************|
    |****************************************|-------|**************************************************| */

export const tadmin_role = Role({
        name: "x_2325624_mytravel.travel_admin",
        description: "Travel admins have full access to the My travel app to view, update, and delete all requests. They can also configure My Travel system properties.",
        containsRoles: ["x_2325624_mytravel.travel_agent"]
});
    
export const tagent_role = Role({
        name: "x_2325624_mytravel.travel_agent",
        description: "Travel agents can view and manage all Travel Request and related records.",
        containsRoles: ["x_2325624_mytravel.travel_booker"]
});