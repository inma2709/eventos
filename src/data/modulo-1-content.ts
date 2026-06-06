import type { AstroComponent } from 'astro/types';

import Modulo1Hub from '../components/sections/modulo-1/Modulo1Hub.astro';
import Section1_1Hub from '../components/sections/modulo-1/Section1-1Hub.astro';
import Section1_1_1 from '../components/sections/modulo-1/Section1-1-1-Definiciones.astro';
import Section1_1_2 from '../components/sections/modulo-1/Section1-1-2-Funciones.astro';
import Section1_1_3 from '../components/sections/modulo-1/Section1-1-3-Clasificacion.astro';
import Section1_1_4 from '../components/sections/modulo-1/Section1-1-4-Legislacion.astro';
import Section1_1_5 from '../components/sections/modulo-1/Section1-1-5-Gabinete.astro';
import Section1_2Hub from '../components/sections/modulo-1/Section1-2Hub.astro';
import Section1_2_1 from '../components/sections/modulo-1/Section1-2-1-Objetivos.astro';
import Section1_2_2 from '../components/sections/modulo-1/Section1-2-2-Componentes.astro';
import Section1_2_3 from '../components/sections/modulo-1/Section1-2-3-Presencia.astro';

/** Contenido desarrollado del Módulo 1 (ruta sin barra inicial). */
export const MODULO_1_CONTENT: Record<string, AstroComponent> = {
  'modulo-1': Modulo1Hub,
  'modulo-1/1-1-introduccion-al-protocolo': Section1_1Hub,
  'modulo-1/1-1-introduccion-al-protocolo/1-1-1-definiciones': Section1_1_1,
  'modulo-1/1-1-introduccion-al-protocolo/1-1-2-funciones-y-necesidad-del-protocolo-en-la-actualid': Section1_1_2,
  'modulo-1/1-1-introduccion-al-protocolo/1-1-3-clasificacion-de-los-distintos-tipos-de-actos': Section1_1_3,
  'modulo-1/1-1-introduccion-al-protocolo/1-1-4-legislacion-y-normativa-protocolaria': Section1_1_4,
  'modulo-1/1-1-introduccion-al-protocolo/1-1-5-gabinete-de-protocolo': Section1_1_5,
  'modulo-1/1-2-claves-protocolarias-de-un-evento': Section1_2Hub,
  'modulo-1/1-2-claves-protocolarias-de-un-evento/1-2-1-objetivos-y-filosofia-del-acto': Section1_2_1,
  'modulo-1/1-2-claves-protocolarias-de-un-evento/1-2-2-componentes-principales': Section1_2_2,
  'modulo-1/1-2-claves-protocolarias-de-un-evento/1-2-3-la-presencia-del-acto-tipos': Section1_2_3,
};

export function getModulo1Content(path: string): AstroComponent | undefined {
  return MODULO_1_CONTENT[path];
}
