import controlador from './lib/04.importexport/controller.js';

export default {
  /**
   * @swagger
   * /api/document/{name}/import:
   *   post:
   *     tags:
   *       - ApiAdministracion
   *     summary: api para importar objetos
   *     description: api para importar objetos
   *     x-roles: ['root','admin']
   *     parameters:
   *       - in: path
   *         name: name
   *         required: true
   *         description: Nombre del objeto a importar
   *         schema:
   *           type: string
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - tipo
   *               - data
   *               - headers
   *               - dropCollection
   *             properties:
   *               tipo:
   *                 type: string
   *                 enum: ['url', 'data']
   *               data:
   *                 type: string
   *                 description: URL origen o JSON serializado según el valor de tipo
   *               headers:
   *                 type: string
   *                 description: Cabeceras HTTP serializadas (para importación desde URL)
   *               dropCollection:
   *                 type: boolean
   *                 description: Indica si se elimina la colección antes de importar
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
  //@route('/api/document/:name/import')
  //@method(['post'])
  //@roles(['root','admin'])
  import: controlador.import,

  /**
   * @swagger
   * /api/document/{name}/export:
   *   get:
   *     tags:
   *       - ApiAdministracion
   *     summary: api para exportar objetos
   *     description: api para exportar objetos
   *     x-roles: ['root','admin']
   *     parameters:
   *       - in: path
   *         name: name
   *         required: true
   *         description: Nombre del objeto a exportar
   *         schema:
   *           type: string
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
  //@route('/api/document/:name/export')
  //@method(['get'])
  //@roles(['root','admin'])
  export: controlador.export,
};
