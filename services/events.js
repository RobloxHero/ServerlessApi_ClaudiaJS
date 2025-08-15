const {randomString} = require('../utils');
const { MongoClient } = require('mongodb');
let mongoUri;
let dbName;
const collectionName = 'events';
let mongo = {};

const setEnv = (req) => {
  mongoUri = req.env.mongoUri;
  dbName = req.env.dbName;
  if (dbName === '' || mongoUri === '') {
    console.warn('no request.env');
  }
};

const mongoDbConnection = async (req) => {
  setEnv(req);
  try {
    if ( !mongo.client || mongo.uri !== mongoUri || !mongo.client.isConnected() || !mongo.db ) {
      mongo.uri = mongoUri;
      let options = { useNewUrlParser: true };
      const c = await MongoClient.connect(mongo.uri, options);
      mongo.client = c ;
      mongo.db = await mongo.client.db(dbName);
    }
    return mongo.db;
  } catch (e) {
    throw `Mongo connection failed \n ${e}`;
  }
};

const getEventsCollection = async (req) => {
  try {
    const db = await mongoDbConnection(req);
    console.log('collection connected');
    return await db.collection(collectionName);
  } catch (e) {
    throw e;
  }
};

export const createEvent = async (req, details) => {
  try {
    const eventsCol = await getEventsCollection(req);
    return await eventsCol.insert(details);
  } catch (e) {
    throw e;
  }
};

