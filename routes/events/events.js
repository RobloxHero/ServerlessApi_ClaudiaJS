import {createEvent} from '../../services/events';
import { locationDetails } from '../location/location';
import moment from 'moment';

export const addEvent = async (request) => {
  try {
    const utcNow = moment.utc();
    const {
      title = `test-title-${utcNow}`,
      body = `<h1>testing testing</h1>`,
      eventStart = utcNow.add(30, 'minutes'),
      eventEnd = utcNow.add(90, 'minutes'),
      creator = 'dev-test',
      locationId = 'ChIJgUpecCvP9YgR3mKGviTjAlM',
      sessionToken = 'asdlkfjasldjflaskdfj'
    } = request.body;
    const details = await locationDetails(request, locationId);
    const geometry = details.location.json.result.geometry.location;
    const utcOffset = details.location.json.result.utc_offset;
    const location = {"coordinates":[geometry.lat, geometry.lng],"type":"Point"};
    const vicinity = details.location.json.result.vicinity;
    let eventDetails = {
      title,
      body,
      eventStart,
      eventEnd,
      creator,
      location,
      utcOffset,
      vicinity
    };
    // console.log(eventDetails)
    let event = await createEvent(request, eventDetails);
    return { success: true, event };
  
  } catch (e) {
    return Error(e);
  }
};
