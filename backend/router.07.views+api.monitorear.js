import controlador from './lib/07.views+api.monitorear/controller.js';

export default {
  /**
   * @swagger
   * /monitorear:
   *   get:
   *     tags:
   *       - Views
   *     summary: pagina para monitorear base de datos
   *     description: pagina para monitorear base de datos
   *     x-roles: ['root']
   *     responses:
   *       200:
   *         description: Respuesta en HTML
   *         content:
   *           text/html:
   *             schema:
   *               type: string
   *       401:
   *         description: No autenticado
   */
  //@route('/monitorear')
  //@method(['get'])
  //@roles(['root'])
  monitorear: controlador.monitorear,

  /**
   * @swagger
   * /api/monitor:
   *   get:
   *     tags:
   *       - ApiAdministracion
   *     summary: servicio para listar datos a monitorear
   *     description: servicio para listar datos a monitorear
   *     x-roles: ['root']
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *       401:
   *         description: No autenticado
   */
  //@route('/api/monitor')
  //@method(['get'])
  //@roles(['root'])
  api: controlador.api,
};
