// Run from client/: node --env-file=.env.local ../supabase/seed-demo.mjs [--dry-run] [--reset-all]
// --reset-all removes every existing account and its related content.
import { createHash, randomBytes } from 'node:crypto';
import { pool } from '../client/backend/dbpool.js';
import { Crypt } from '../client/backend/libs/crypt.js';

const resetAll = process.argv.includes('--reset-all');
const dryRun = process.argv.includes('--dry-run');

const profiles = [
  ['luz_urbana', 'Lucía', 'Ríos', 'Luces de la ciudad', 'Art', 'AR', 'es', '#d65a5a', 'Fotografío esos rincones de la ciudad que solemos pasar de largo.'],
  ['taller_verde', 'Alma', 'Flores', 'Jardines pequeños', 'Nature', 'AR', 'es', '#6b9b71', 'Colecciono ideas para sumar verde a cualquier espacio.'],
  ['mesa_lenta', 'Tomás', 'Luna', 'Cocina casera', 'Food', 'UY', 'es', '#c98352', 'Recetas simples, mesas compartidas y tiempo para disfrutar.'],
  ['rutas_cortas', 'Valentina', 'Costa', 'Escapadas cercanas', 'Travel', 'CL', 'es', '#648caa', 'Busco caminos cortos con historias largas para contar.'],
  ['trazo_libre', 'Bruno', 'Paredes', 'Dibujos espontáneos', 'Art', 'AR', 'es', '#a56fb1', 'Dibujo ideas antes de que se escapen del cuaderno.'],
  ['casa_simple', 'Elena', 'Vidal', 'Espacios acogedores', 'Home Decoration', 'ES', 'es', '#b58273', 'Pequeños cambios que hacen sentir una casa más propia.'],
  ['cafe_ideas', 'Nicolás', 'Paz', 'Rituales de café', 'Drinks', 'CO', 'es', '#7c6553', 'Una taza, una libreta y nuevas ideas cada mañana.'],
  ['mirada_norte', 'Sofía', 'Gil', 'Paisajes abiertos', 'Nature', 'MX', 'es', '#7b9a97', 'Guardo horizontes y momentos de aire libre.'],
  ['diseno_claro', 'Lara', 'Torres', 'Diseño editorial', 'Design', 'ES', 'es', '#d29b50', 'Tipografía, composición y páginas que dan ganas de leer.'],
  ['huerta_balcon', 'Julián', 'Rey', 'Plantas en casa', 'Nature', 'AR', 'es', '#689177', 'Aprendo a cultivar con poco espacio y mucha paciencia.'],
  ['moda_sin_prisa', 'Abril', 'Soto', 'Ropa con personalidad', 'Fashion', 'AR', 'es', '#b87698', 'Prendas favoritas, combinaciones nuevas y estilo cotidiano.'],
  ['pantallas_creativas', 'Leo', 'Ruiz', 'Interfaces digitales', 'Technology', 'US', 'en', '#6579b4', 'Exploro productos digitales que se sienten claros y humanos.'],
  ['tinta_papel', 'Clara', 'Mora', 'Cuadernos ilustrados', 'Art', 'AR', 'es', '#c2717e', 'Páginas llenas de bocetos, letras y pequeños hallazgos.'],
  ['viaje_lento', 'Emilia', 'Castro', 'Ciudades caminables', 'Travel', 'BR', 'pt', '#5e98a2', 'Viajar sin apuro y mirar todo lo que aparece en el camino.'],
  ['recetas_casa', 'Inés', 'Vega', 'Postres de domingo', 'Desserts', 'AR', 'es', '#d2a56e', 'El lado dulce de las reuniones y las recetas heredadas.'],
  ['rincones_calidos', 'Marina', 'Medina', 'Decoración cotidiana', 'Home Decoration', 'CL', 'es', '#ad816d', 'Texturas suaves, luz natural y lugares para quedarse.'],
  ['mundos_animados', 'Daniel', 'Suárez', 'Historias ilustradas', 'Anime', 'MX', 'es', '#8d75bb', 'Personajes, escenas y mundos imaginados en papel.'],
  ['patas_felices', 'Paula', 'Ortiz', 'Animales curiosos', 'Animals', 'PE', 'es', '#b89562', 'Momentos tiernos de los compañeros de cuatro patas.'],
  ['aire_libre', 'Ciro', 'Acosta', 'Días al aire libre', 'Sports', 'AR', 'es', '#6d9d8c', 'Movimiento, senderos y planes para salir un rato más.'],
  ['colores_hoy', 'Emma', 'Vera', 'Paletas de color', 'Beauty', 'UY', 'es', '#c47f9b', 'Pruebo combinaciones de color para mirar lo común de otra manera.'],
  ['taller_madera', 'Gael', 'Domínguez', 'Objetos hechos a mano', 'Design', 'AR', 'es', '#9d7557', 'Materiales nobles, herramientas y piezas con historia.'],
  ['ciudad_bici', 'Nora', 'Franco', 'Movilidad urbana', 'Vehicles', 'CO', 'es', '#5e9b9c', 'Recorridos urbanos, bicicletas y calles para descubrir.'],
  ['sonidos_luces', 'Ian', 'López', 'Escenas de conciertos', 'Entertainment', 'MX', 'es', '#806eac', 'Guardo la energía de los shows y sus pequeños detalles.'],
  ['gatos_casa', 'Renata', 'Silva', 'Gatos y hogares', 'Animals', 'BR', 'pt', '#b58b71', 'Una colección de rincones cómodos y visitantes felinos.'],
];

const ideas = [
  ['Una mañana entre {focus}', 'Los primeros minutos del día cambian la forma de mirar {focus}. Guardé esta idea para volver a ella cuando necesite inspiración.'],
  ['Pequeños detalles de {focus}', 'A veces lo más interesante está en un detalle mínimo. Esta mirada sobre {focus} me recordó que vale la pena detenerse.'],
  ['Mirar {focus} con otros ojos', 'Probé cambiar el punto de vista y apareció una historia nueva. Así se siente explorar {focus} sin un plan fijo.'],
  ['Un rincón para {focus}', 'Hay espacios que invitan a quedarse un momento más. Este es uno de mis favoritos para pensar en {focus}.'],
  ['El color de {focus}', 'La combinación de tonos fue lo primero que me llamó la atención. Me dieron ganas de imaginar otra versión de {focus}.'],
  ['Notas visuales sobre {focus}', 'Una referencia que quiero conservar en mi tablero. Tiene algo simple y cercano que funciona muy bien con {focus}.'],
  ['Lo que aprendí de {focus}', 'No siempre hace falta una gran idea: observar, probar y volver a empezar también es parte de {focus}.'],
  ['Un día tranquilo con {focus}', 'Esta imagen me hizo bajar un cambio. La guardo para esos días en que quiero disfrutar {focus} con calma.'],
  ['Mi colección de {focus}', 'Cada referencia suma una pieza distinta. Esta encontró su lugar entre mis ideas favoritas sobre {focus}.'],
  ['Cuando {focus} cambia de ritmo', 'Una pausa inesperada puede abrir una posibilidad nueva. Eso fue lo que encontré hoy en {focus}.'],
  ['Una idea sencilla para {focus}', 'Lo simple también puede sorprender. Me llevo esta composición como punto de partida para seguir creando con {focus}.'],
  ['Texturas que recuerdan a {focus}', 'Me gustó el contraste entre lo suave y lo intenso. Es una forma distinta de contar algo sobre {focus}.'],
  ['Volver a empezar con {focus}', 'Guardé esta referencia porque me anima a probar de nuevo, cambiar una cosa y ver qué pasa con {focus}.'],
  ['Bocetos de {focus}', 'No todo tiene que estar terminado para valer la pena. Esta idea conserva la energía de un primer intento con {focus}.'],
  ['Un hallazgo para compartir: {focus}', 'Encontré algo que me hizo sonreír y pensé que podía inspirar a alguien más. Lo sumo a mis favoritos de {focus}.'],
];

const heights = [660, 810, 720, 920, 760, 850, 680, 970, 740, 890, 700, 830, 780, 940, 730];
const comments = [
  'Me gusta mucho esta forma de verlo.',
  'Qué buena idea para guardar y volver después.',
  'Los detalles hacen toda la diferencia.',
  'Esto me dio ganas de probar algo parecido.',
  'Una referencia muy linda para el tablero.',
];

const uuidFor = (kind, key) => {
  const hash = createHash('md5').update(`pinterest-preview:${kind}:${key}`).digest('hex');
  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-${hash.slice(12, 16)}-${hash.slice(16, 20)}-${hash.slice(20)}`;
};

const userId = (slug) => uuidFor('user', slug);
const postId = (slug, number) => uuidFor('post', `${slug}:${number}`);
const boardId = (slug, number) => uuidFor('board', `${slug}:${number}`);
const json = (rows) => JSON.stringify(rows);
const client = await pool.connect();

try {
  await client.query('BEGIN');
  if (resetAll) {
    await client.query('DELETE FROM public.users');
  } else {
    await client.query(`DELETE FROM public.users
      WHERE (username = 'curaduria_demo' OR username LIKE 'demo_%')
        AND email_address LIKE '%@example.invalid'`);
  }

  const discardedPasswordHash = await Crypt(randomBytes(32).toString('hex'));
  const users = profiles.map(([slug, name, surname, focus, category, country, lang, color, bio]) => ({
    id: userId(slug), username: `demo_${slug}`, email: `${slug}@example.invalid`,
    password: discardedPasswordHash, name, surname, focus, category, country, lang,
    color, bio, letter: name.charAt(0).toUpperCase(),
  }));
  await client.query(`
    INSERT INTO public.users
      (id, username, email_address, password, country_id, lang_id, birthdate,
       gender_id, name, surname, about_you, avatar_background, avatar_letter, avatar_letter_color)
    SELECT u.id, u.username, u.email, u.password, c.id, l.id, '1990-01-01'::date,
      g.id, u.name, u.surname, u.bio, u.color, u.letter, '#ffffff'
    FROM jsonb_to_recordset($1::jsonb) AS u(
      id uuid, username text, email text, password text, country text, lang text,
      name text, surname text, bio text, color text, letter text)
    JOIN public.countries c ON c.prefix = u.country
    JOIN public.languages l ON l.abbreviation = u.lang
    JOIN public.genders g ON g.name = 'Nonbinary'
  `, [json(users)]);

  const posts = users.flatMap((user) => ideas.map(([title, description], index) => ({
    id: postId(user.username.slice(5), index + 1),
    userId: user.id,
    title: title.replaceAll('{focus}', user.focus.toLowerCase()),
    description: description.replaceAll('{focus}', user.focus.toLowerCase()),
    body: `https://picsum.photos/seed/pinterest-${user.username}-${index + 1}/500/${heights[index]}`,
    alt: `Imagen de inspiración visual sobre ${user.focus.toLowerCase()}`,
    category: user.category,
  })));
  await client.query(`
    INSERT INTO public.posts (id, user_id, title, description, body, alt_text, topics)
    SELECT p.id, p.user_id, p.title, p.description, p.body, p.alt, ARRAY[c.id]
    FROM jsonb_to_recordset($1::jsonb) AS p(
      id uuid, user_id uuid, title text, description text, body text, alt text, category text)
    JOIN public.categories c ON c.name = p.category
  `, [json(posts.map((post) => ({
    id: post.id, user_id: post.userId, title: post.title,
    description: post.description, body: post.body, alt: post.alt, category: post.category,
  })))]);

  const boards = users.flatMap((user) => [
    { id: boardId(user.username.slice(5), 1), user_id: user.id,
      name: `Favoritos de ${user.focus.toLowerCase()}`,
      description: `Referencias que ${user.name} guarda para volver a mirar.` },
    { id: boardId(user.username.slice(5), 2), user_id: user.id,
      name: `Ideas para probar`,
      description: `Nuevas posibilidades alrededor de ${user.focus.toLowerCase()}.` },
  ]);
  await client.query(`
    INSERT INTO public.boards (id, user_id, name, description)
    SELECT id, user_id, name, description
    FROM jsonb_to_recordset($1::jsonb) AS b(id uuid, user_id uuid, name text, description text)
  `, [json(boards)]);

  const boardPosts = users.flatMap((user) => ideas.map((_, index) => ({
    board_id: boardId(user.username.slice(5), index < 8 ? 1 : 2),
    post_id: postId(user.username.slice(5), index + 1),
  })));
  await client.query(`
    INSERT INTO public.board_posts (board_id, post_id)
    SELECT board_id, post_id
    FROM jsonb_to_recordset($1::jsonb) AS bp(board_id uuid, post_id uuid)
  `, [json(boardPosts)]);

  const follows = users.flatMap((user, index) => [1, 2, 3].map((step) => ({
    follower_id: user.id,
    following_id: users[(index + step) % users.length].id,
  })));
  await client.query(`
    INSERT INTO public.following_accounts (follower_id, following_id)
    SELECT follower_id, following_id
    FROM jsonb_to_recordset($1::jsonb) AS f(follower_id uuid, following_id uuid)
  `, [json(follows)]);

  const likes = users.flatMap((user, index) => ideas.flatMap((_, postIndex) => [1, 2].map((step) => ({
    user_id: users[(index + postIndex + step) % users.length].id,
    post_id: postId(user.username.slice(5), postIndex + 1),
  }))));
  await client.query(`
    INSERT INTO public.likes (user_id, post_id)
    SELECT user_id, post_id
    FROM jsonb_to_recordset($1::jsonb) AS l(user_id uuid, post_id uuid)
  `, [json(likes)]);

  const demoComments = users.flatMap((user, index) => ideas.flatMap((_, postIndex) =>
    postIndex % 3 === 0 ? [{
      id: uuidFor('comment', `${user.username}:${postIndex}`),
      user_id: users[(index + 4) % users.length].id,
      post_id: postId(user.username.slice(5), postIndex + 1),
      content: comments[(index + postIndex) % comments.length],
    }] : []));
  await client.query(`
    INSERT INTO public.comments (id, user_id, post_id, content)
    SELECT id, user_id, post_id, content
    FROM jsonb_to_recordset($1::jsonb) AS c(id uuid, user_id uuid, post_id uuid, content text)
  `, [json(demoComments)]);

  const saved = users.flatMap((user, index) => [1, 2, 3, 4].map((number) => ({
    user_id: user.id,
    post_id: postId(users[(index + 1) % users.length].username.slice(5), number),
  })));
  await client.query(`
    INSERT INTO public.saved_profile_posts (user_id, post_id)
    SELECT user_id, post_id
    FROM jsonb_to_recordset($1::jsonb) AS s(user_id uuid, post_id uuid)
  `, [json(saved)]);

  await client.query(dryRun ? 'ROLLBACK' : 'COMMIT');
  process.stdout.write(`${dryRun ? 'Validated' : 'Seeded'} ${users.length} demo accounts, ${posts.length} pins, ${boards.length} boards, ${demoComments.length} comments.\n`);
} catch (error) {
  await client.query('ROLLBACK');
  throw error;
} finally {
  client.release();
  await pool.end();
}
