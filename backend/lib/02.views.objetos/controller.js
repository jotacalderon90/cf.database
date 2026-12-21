import log from 'cl.jotacalderon.cf.framework/lib/log.js';
const logger = log(import.meta.filename);
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';

import domain from '../domain.js';

export default {
  coleccion: async function (req, res) {
    try {
      res.render('database/01.objetos/collection/_', {
        roles: req.user ? req.user.roles : [],
        __hostAccount: domain.getHostAccount(req),
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req)
      });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.coleccion + ' ' + constants.error.controlador
      );
    }
  },

  formulario: async function (req, res) {
    try {
      res.render('database/01.objetos/form/_', {
        roles: req.user ? req.user.roles : [],
        id: '',
        __hostAccount: domain.getHostAccount(req),
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req)
      });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.formulario + ' ' + constants.error.controlador
      );
    }
  },

  documento: async function (req, res) {
    try {
      res.render('database/01.objetos/form/_', {
        roles: req.user ? req.user.roles : [],
        id: req.params.name,
        __hostAccount: domain.getHostAccount(req),
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req)
      });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.documento + ' ' + constants.error.controlador
      );
    }
  },
};
