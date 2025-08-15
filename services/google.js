import  gmaps from '@google/maps' 
let gmapClient;

const init = async (req) => {
    if (!gmapClient) {
        return gmapClient = await gmaps.createClient({
            key: req.env.gtoken,
            Promise: Promise
        });
    }
    return await gmapClient
}

export const gmapGCode = async (req, query, sessiontoken) => {
    const gmapClient = await init(req);
    return await gmapClient.placesAutoComplete({input: query, sessiontoken: sessiontoken}).asPromise()
}

export const gmapPlaceDetails = async (req, id, sessiontoken) => {
    const gmapClient = await init(req);
    return await gmapClient.place({placeid: id, sessiontoken: sessiontoken}).asPromise()
}