import ApiBuilder from 'claudia-api-builder';
import createEvent from './routes/events/index';
import locationDetails from './routes/location/details';
import getLocation from './routes/location/index';
const api = new ApiBuilder({ mergeVars: true });
require('isomorphic-fetch');

api.corsOrigin('*');
api.corsHeaders('Origin, X-Requested-With, Content-Type, Accept, Authorization', 'Access-Control-Allow-Origin');
api.corsMaxAge(3000);

const _responder = (api) =>  (response, statusCode = 200) => new api.ApiResponse(response, {'Content-Type': 'application/json'}, statusCode);
const responder = _responder(api);

// api.registerAuthorizer('cognito', {
//   providerARNs: [process.env.test_authorizerArn]
// });

locationDetails(api, responder);
createEvent(api, responder);
getLocation(api, responder);

module.exports = api;
