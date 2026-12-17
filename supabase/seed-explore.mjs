// Run from client/: node --env-file=.env.local ../supabase/seed-explore.mjs [--dry-run]
// Adds demo content to sparse categories without removing existing accounts or pins.
import { createHash, randomBytes } from 'node:crypto';
import { pool } from '../client/backend/dbpool.js';
import { Crypt } from '../client/backend/libs/crypt.js';

const targetPinsPerCategory = 60;
const dryRun = process.argv.includes('--dry-run');
const profiles = [
  ['Sports', 'movimiento_diario', 'Alex', 'Pereyra', ['entrenamientos al aire libre', 'canchas de barrio', 'carreras al amanecer', 'equipos en movimiento', 'rutas para caminar', 'juegos de fin de semana']],
  ['Health', 'habitos_sanos', 'Julieta', 'Méndez', ['pausas conscientes', 'descanso reparador', 'rutinas de bienestar', 'movimiento suave', 'comidas equilibradas', 'momentos de calma']],
  ['Technology', 'ideas_digitales', 'Mateo', 'Salas', ['escritorios creativos', 'herramientas digitales', 'interfaces simples', 'proyectos electrónicos', 'espacios de trabajo', 'ideas para programar']],
  ['Entertainment', 'escenas_vivas', 'Micaela', 'Rojas', ['noches de cine', 'escenarios iluminados', 'festivales de música', 'historias en pantalla', 'entradas de teatro', 'planes culturales']],
  ['Food', 'sabores_cercanos', 'Ramiro', 'Leiva', ['desayunos caseros', 'platos para compartir', 'ingredientes frescos', 'recetas de estación', 'mesas de domingo', 'cocina cotidiana']],
  ['Desserts', 'dulce_taller', 'Vera', 'Campos', ['tortas caseras', 'galletas recién hechas', 'frutas de temporada', 'postres para compartir', 'chocolate y café', 'meriendas tranquilas']],
  ['Haircuts', 'cortes_con_onda', 'Noelia', 'Ferreyra', ['flequillos nuevos', 'cabello corto', 'capas suaves', 'rulos naturales', 'peinados cotidianos', 'cambios de estilo']],
  ['Vehicles', 'caminos_urbanos', 'Facundo', 'Ibarra', ['bicicletas urbanas', 'autos clásicos', 'viajes en tren', 'motos de ciudad', 'rutas abiertas', 'diseño automotor']],
  ['Beauty', 'color_cotidiano', 'Luna', 'Peralta', ['rutinas simples', 'colores suaves', 'maquillaje creativo', 'cuidado de la piel', 'detalles de uñas', 'looks naturales']],
  ['Fashion', 'prendas_propias', 'Olivia', 'Correa', ['ropa de segunda mano', 'capas de invierno', 'conjuntos cómodos', 'accesorios favoritos', 'colores de temporada', 'estilo de calle']],
  ['Travel', 'mapas_abiertos', 'Damián', 'Sosa', ['calles nuevas', 'escapadas cercanas', 'paisajes de montaña', 'pueblos pequeños', 'viajes en tren', 'atardeceres de viaje']],
  ['Tattoos', 'tinta_personal', 'Simón', 'Benítez', ['líneas finas', 'flores en tinta', 'diseños geométricos', 'bocetos pequeños', 'tatuajes de animales', 'ideas en blanco y negro']],
  ['Art', 'miradas_en_papel', 'Candela', 'Ponce', ['pinturas de color', 'bocetos rápidos', 'collages de papel', 'retratos expresivos', 'murales urbanos', 'formas abstractas']],
  ['Design', 'formas_claras', 'Tomás', 'Herrera', ['afiches tipográficos', 'objetos cotidianos', 'paletas de color', 'diseño editorial', 'identidades visuales', 'composiciones simples']],
  ['Quotes', 'palabras_guardadas', 'Amparo', 'Molina', ['frases para empezar', 'palabras de ánimo', 'ideas para pensar', 'recuerdos escritos', 'notas de gratitud', 'mensajes para compartir']],
  ['Home Decoration', 'casa_con_luz', 'Pilar', 'Navarro', ['rincones luminosos', 'plantas de interior', 'mesas de madera', 'texturas suaves', 'espacios pequeños', 'objetos con historia']],
  ['Animals', 'vidas_animales', 'Rocío', 'Aguirre', ['gatos curiosos', 'perros de paseo', 'aves de jardín', 'animales del campo', 'compañeros de hogar', 'huellas en la naturaleza']],
  ['Nature', 'paisajes_vivos', 'Nicolás', 'Farias', ['bosques tranquilos', 'ríos de montaña', 'flores silvestres', 'cielos abiertos', 'senderos verdes', 'amaneceres en la costa']],
  ['Funny', 'risa_en_casa', 'Belén', 'Ledesma', ['gestos inesperados', 'momentos graciosos', 'mascotas traviesas', 'dibujos con humor', 'situaciones cotidianas', 'chistes visuales']],
  ['Love', 'afectos_cercanos', 'Emilia', 'Giménez', ['abrazos sinceros', 'cartas escritas', 'detalles compartidos', 'amistades largas', 'recuerdos en pareja', 'gestos de cariño']],
  ['Wallpapers', 'fondos_del_dia', 'Lara', 'Acosta', ['fondos minimalistas', 'colores degradados', 'paisajes para pantalla', 'formas geométricas', 'texturas de papel', 'cielos de colores']],
  ['Anime', 'mundos_dibujados', 'Iñaki', 'Vargas', ['personajes originales', 'escenas de fantasía', 'bocetos de acción', 'paletas de anime', 'fondos ilustrados', 'historias en viñetas']],
  ['Drinks', 'vasos_y_tazas', 'Agustina', 'Cabrera', ['cafés de mañana', 'jugos frescos', 'bebidas de verano', 'tés de tarde', 'tragos sin alcohol', 'mesas de cafetería']],
];

const titles = [
  'Una idea para {motif}', 'Detalles de {motif}', 'Otra mirada sobre {motif}',
  'Para guardar: {motif}', 'Colores de {motif}', 'Un momento de {motif}',
  'Inspiración en {motif}', 'Mi referencia de {motif}',
  'Algo especial de {motif}', 'Volver a mirar {motif}',
];
const descriptions = [
  'Una imagen para volver cuando busque ideas sobre {motif}.',
  'Me gustó cómo un detalle sencillo cambia por completo {motif}.',
  'Guardé esta referencia por sus colores y su forma de mostrar {motif}.',
  'Una manera distinta de explorar {motif} y encontrar nuevas posibilidades.',
  'Esta escena me recordó por qué disfruto tanto {motif}.',
  'Un pequeño hallazgo visual para compartir con quienes disfrutan {motif}.',
  'Las mejores ideas a veces aparecen al detenerse a observar {motif}.',
  'Una composición simple que me dio ganas de probar algo con {motif}.',
  'Entre tantas referencias, esta sobre {motif} merecía un lugar propio.',
  'Una nueva perspectiva para seguir descubriendo {motif}.',
];

const uuidFor = (kind, value) => {
  const hash = createHash('md5').update(`pinterest-explore:${kind}:${value}`).digest('hex');
  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-${hash.slice(12, 16)}-${hash.slice(16, 20)}-${hash.slice(20)}`;
};

const client = await pool.connect();
try {
  await client.query('BEGIN');
  const { rows: categories } = await client.query(`
    SELECT c.id, c.name, count(p.id)::integer AS pin_count
    FROM public.categories c
    LEFT JOIN public.posts p ON c.id = ANY(p.topics)
    GROUP BY c.id, c.name
    ORDER BY c.name
  `);
  const categoryByName = new Map(categories.map((category) => [category.name, category]));
  const missing = profiles.filter(([name]) => !categoryByName.has(name));
  if (missing.length) throw new Error(`Missing categories: ${missing.map(([name]) => name).join(', ')}`);

  const password = await Crypt(randomBytes(32).toString('hex'));
  let insertedPins = 0;
  for (const [categoryName, slug, name, surname, motifs] of profiles) {
    const category = categoryByName.get(categoryName);
    const amount = Math.max(0, targetPinsPerCategory - category.pin_count);
    if (!amount) continue;

    const userId = uuidFor('user', slug);
    await client.query(`
      INSERT INTO public.users
        (id, username, email_address, password, country_id, lang_id, birthdate,
         gender_id, name, surname, about_you, avatar_background, avatar_letter,
         avatar_letter_color)
      SELECT $1, $2, $3, $4, c.id, l.id, '1990-01-01'::date,
        g.id, $5, $6, $7, $8, $9, '#ffffff'
      FROM public.countries c, public.languages l, public.genders g
      WHERE c.prefix = 'AR' AND l.abbreviation = 'es' AND g.name = 'Nonbinary'
      ON CONFLICT (id) DO NOTHING
    `, [userId, `demo_${slug}`, `${slug}@example.invalid`, password, name, surname,
      `Colecciono ideas y referencias sobre ${categoryName.toLowerCase()}.`,
      '#7b8f9d', name.charAt(0)]);

    const pins = Array.from({ length: amount }, (_, index) => {
      const motif = motifs[index % motifs.length];
      const idea = Math.floor(index / motifs.length) % titles.length;
      return {
        id: uuidFor('pin', `${slug}:${index + 1}`),
        user_id: userId,
        title: titles[idea].replace('{motif}', motif),
        description: descriptions[idea].replace('{motif}', motif),
        body: `https://picsum.photos/seed/pinterest-explore-${slug}-${index + 1}/500/${680 + (index % 7) * 45}`,
        alt_text: `Imagen de inspiración sobre ${motif}`,
        topics: [category.id],
      };
    });
    const result = await client.query(`
      INSERT INTO public.posts (id, user_id, title, description, body, alt_text, topics)
      SELECT id, user_id, title, description, body, alt_text, topics
      FROM jsonb_to_recordset($1::jsonb) AS p(
        id uuid, user_id uuid, title text, description text,
        body text, alt_text text, topics uuid[])
      ON CONFLICT (id) DO NOTHING
    `, [JSON.stringify(pins)]);
    insertedPins += result.rowCount;
    process.stdout.write(`${categoryName}: ${category.pin_count} + ${result.rowCount}\n`);
  }
  await client.query(dryRun ? 'ROLLBACK' : 'COMMIT');
  process.stdout.write(`${dryRun ? 'Validated' : 'Added'} ${insertedPins} demo pins.\n`);
} catch (error) {
  await client.query('ROLLBACK');
  throw error;
} finally {
  client.release();
  await pool.end();
}
