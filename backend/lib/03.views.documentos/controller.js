import log from 'cl.jotacalderon.cf.framework/lib/log.js';
const logger = log(import.meta.filename);
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import domain from '../domain.js';
import view from '../view.js';
import view_to_form from '../view_to_form.js';

import constants from './constants.js';
import validator from './validator.js';
import service from './service.js';

export default {
  coleccion: async function (req, res) {
    try {
      const parseResult = validator.coleccion.safeParse(req.params);

      if (!parseResult.success) {
        response.renderError(req, res, constants.error.validacion);
        return;
      }

      const host = domain.getParentDomain(req.headers.host);

      const respuesta = await service.coleccion({
        ...parseResult.data,
        host: host,
      });

      const hasForm = await view_to_form(parseResult.data.name, host);

      res.render('database/02.registros/collection/_', {
        roles: req.user ? req.user.roles : [],
        object: respuesta,
        hasForm,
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
      const parseResult = validator.formulario.safeParse(req.params);

      if (!parseResult.success) {
        response.renderError(req, res, constants.error.validacion);
        return;
      }

      const host = domain.getParentDomain(req.headers.host);

      const respuesta = await service.formulario({
        ...parseResult.data,
        host: host,
      });

      const hasForm = await view_to_form(parseResult.data.name, host);

      let viewToRender = 'database/02.registros/form/_';
      if (req.query.type === 'html' && hasForm) {
        viewToRender = await view('database/03.cms/' + parseResult.data.name + '/_', host);
      }

      res.render(viewToRender, {
        roles: req.user ? req.user.roles : [],
        object: respuesta,
        registro: {},
        hasForm,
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
      const parseResult = validator.documento.safeParse(req.params);

      if (!parseResult.success) {
        response.renderError(req, res, constants.error.validacion);
        return;
      }

      const host = domain.getParentDomain(req.headers.host);

      const respuesta = await service.documento({
        ...parseResult.data,
        host: host,
      });

      const hasForm = await view_to_form(parseResult.data.name, host);

      let viewToRender = 'database/02.registros/form/_';
      if (req.query.type === 'html' && hasForm) {
        viewToRender = await view('database/03.cms/' + parseResult.data.name + '/_', host);
      }

      res.render(viewToRender, {
        roles: req.user ? req.user.roles : [],
        object: respuesta.objeto,
        registro: respuesta.registro,
        hasForm,
        __host: host,
        __hostAccount: domain.getHostAccount(req),
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req),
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
