import constants from '../constants.js';

const _constants = structuredClone(constants);

_constants.error.rest.monitorear = 'Error al generar pagina para monitorear';
_constants.error.rest.api = 'Error al obtener registros para monitorear';

export default _constants;
