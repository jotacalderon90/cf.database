import log from 'cl.jotacalderon.cf.framework/lib/log.js';
const logger = log(import.meta.filename);
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';
import validator from './validator.js';
import service from './service.js';

import domain from '../domain.js';

export default {
  monitorear: async function (req, res) {
    try {
      res.render('database/monitorear/_', {
        roles: req.user ? req.user.roles : [],
        __hostAccount: domain.getHostAccount(req),
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req)
      });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.monitorear + ' ' + constants.error.controlador
      );
    }
  },

  api: async function (req, res) {
    try {
      const parseResult = validator.api.safeParse(req.query);

      if (!parseResult.success) {
        logger.error(parseResult);
        response.APIError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.api({
        ...parseResult.data,
        host: req.headers.host,
      });

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.APIError(req, res, constants.error.rest.api + ' ' + constants.error.controlador);
    }
  },
};
