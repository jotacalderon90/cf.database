import log from 'cl.jotacalderon.cf.framework/lib/log.js';
const logger = log(import.meta.filename);

import constants from './constants.js';

import repository from '../_repository/_.js';

export default {
  api: async function (input) {
    try {
      const collection = await repository.collection(
        'mongo_monitor',
        {},
        {
          skip: input.skip,
          limit: 24,
          sort: {
            ts: -1,
          },
        }
      );

      return collection;
    } catch (error) {
      logger.error(error);
      throw new Error(
        error instanceof Error
          ? error.message
          : constants.error.rest.api + ' ' + constants.error.servicio
      );
    }
  },
};
