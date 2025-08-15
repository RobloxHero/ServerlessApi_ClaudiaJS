import { addEvent } from './events';

export default (api , responder) => {
  api.post('/events', (request) => {
    'use strict';
    return addEvent(request)
        .then(data => responder(data))
        .catch(e => responder(e,null,401));
  });
};