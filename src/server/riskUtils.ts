import { gs, type GlideRecord } from '@servicenow/glide';

export function calculateDestinationRisk (current: GlideRecord, previous: GlideRecord) {
    const raw_risk = parseFloat(current.getValue("raw_risk_score"));
    const zero_flp = parseFloat("0");
    const one_flp  = parseFloat("1");
    const five_flp = parseFloat("5");
    let dest_risk_lvl = 0;
    
    switch (true) {
        case raw_risk === zero_flp:
            dest_risk_lvl = 0;
            break;
        case raw_risk > zero_flp && raw_risk < one_flp:
            dest_risk_lvl = 1;
            break;
        case raw_risk > five_flp:
            dest_risk_lvl = 5;
            break;
        default:
            dest_risk_lvl = Math.round(raw_risk);
    }

    current.setValue("destination_risk_level", dest_risk_lvl);
}