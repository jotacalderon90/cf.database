import log from 'cl.jotacalderon.cf.framework/lib/log.js';
const logger = log(import.meta.filename);

import constants from '../constants.js';

import repository from '../_repository/_.js';

export default {
  monitor: async function () {
    try {
      logger.info('Cron start');

      const monitor = await repository.monitor();

      monitor.host = process.env.HOST_MONITOR;

      const created = await repository.create('mongo_monitor', monitor);
      logger.info(created);
      logger.info('Cron finish');
    } catch (error) {
      logger.error(error);
      throw new Error(
        error instanceof Error ? error.message : 'Error monitor' + ' ' + constants.error.controlador
      );
    }
  },
};
