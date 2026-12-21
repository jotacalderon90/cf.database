import fs from 'fs';

import log from 'cl.jotacalderon.cf.framework/lib/log.js';
const logger = log(import.meta.filename);

import view from './view.js';

const fileCache = new Map();

export default async function (nameObject, host) {
  const id = nameObject + host;
  let existe_formulario = false;
  try {
    if (fileCache.has(id)) {
      return fileCache.get(id);
    }
    //Valido si existe formulario propio para dominio
    const path_form = 'database/03.cms/' + nameObject + '/_';
    const path_view = await view(path_form, host);
    if (path_view != path_form) {
      //existe formulario propio para dominio
      existe_formulario = true;
    } else {
      //No existe formulario propio para dominio , validar que exista para objeto general (blog/ecommerce/story)
      existe_formulario = await fs.promises
        .access(
          process.cwd() + '/' + (process.env.FRONTEND || 'frontend') + '/' + path_form + '.html'
        )
        .then(() => true)
        .catch(() => false);
    }
  } catch (error) {
    logger.error(error);
  }

  fileCache.set(id, existe_formulario);
  return existe_formulario;
};
