export interface Post { slug: string; title: string; h1: string; description: string; date: string; image: string; services: string[] }
export const posts: Post[] = [
  {
    slug: 'cuanto-cuesta-una-subestacion-electrica-en-cancun',
    title: '¿Cuánto cuesta una subestación eléctrica en Cancún? | Greco',
    h1: '¿Cuánto cuesta una subestación eléctrica en Cancún? Los 6 factores que definen el precio',
    description: 'Qué define el costo de una subestación eléctrica para un hotel, condominio o comercio en Cancún: capacidad, tipo, acometida, obra civil, trámites CFE y entrega.',
    date: '2026-11-28', image: 'lineas-alta-tension-subestacion', services: ['subestaciones', 'cfe'],
  },
  {
    slug: 'remodelar-un-hotel-en-operacion-instalaciones-por-etapas',
    title: 'Remodelar un hotel en operación por etapas | Greco',
    h1: 'Cómo remodelar las instalaciones de un hotel sin cerrarlo',
    description: 'Guía para planear la remodelación eléctrica e hidrosanitaria de un hotel en operación por bloques de habitaciones, sin afectar a los huéspedes.',
    date: '2026-11-28', image: 'habitacion-hotel-remodelacion-instalaciones', services: ['electricas', 'hidraulicas', 'proyectos-mep'],
  },
  {
    slug: 'por-que-tarda-el-agua-caliente-retorno-hoteles-residencias',
    title: '¿Por qué tarda en salir el agua caliente? Retorno | Greco',
    h1: '¿Por qué tarda en salir el agua caliente? El sistema de retorno en hoteles y residencias',
    description: 'Por qué el agua caliente tarda en llegar a regaderas y lavabos, cuánto se desperdicia y cómo se resuelve con un sistema de retorno bien balanceado.',
    date: '2026-11-28', image: 'isometrico-instalacion-hidraulica', services: ['hidraulicas'],
  },
];
