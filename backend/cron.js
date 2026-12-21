import cron from 'node-cron';

import controlador from './lib/cron/controller.js';

if(process.env.CRON_CHEDULE_MONITOR) {
  cron.schedule(process.env.CRON_CHEDULE_MONITOR, controlador.monitor);
}

export default {}