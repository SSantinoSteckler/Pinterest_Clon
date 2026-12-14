-- Optional public preview content. The demo account has a discarded random
-- password; visitors can register their own accounts to use social features.
insert into public.users (
  id, username, email_address, password, country_id, lang_id, birthdate,
  gender_id, name, surname, avatar_background, avatar_letter,
  avatar_letter_color, about_you
) values (
  '00000000-0000-4000-8000-000000000201',
  'curaduria_demo',
  'curaduria-demo@example.invalid',
  '$2a$10$3DmIzLAvFn4VN.of3bgRm.ZVEp9ehJJheuTCyLuVnSHwmAJSZdtym',
  '00000000-0000-4000-8000-000000000021',
  '00000000-0000-4000-8000-000000000011',
  '2000-01-01',
  '00000000-0000-4000-8000-000000000003',
  'Curaduría', 'Demo', '#b85c38', 'C', '#ffffff',
  'Colección de ejemplo para explorar el proyecto.'
) on conflict (id) do nothing;

insert into public.posts (id, user_id, title, description, body, topics, alt_text) values
  ('00000000-0000-4000-8000-000000000301', '00000000-0000-4000-8000-000000000201', 'Inspiración visual 01', 'Una imagen para empezar a explorar ideas.', 'https://picsum.photos/seed/pinterest-demo-01/700/1000', array['00000000-0000-4000-8000-000000000113']::uuid[], 'Fotografía de inspiración visual'),
  ('00000000-0000-4000-8000-000000000302', '00000000-0000-4000-8000-000000000201', 'Inspiración visual 02', 'Guardá esta idea en un tablero.', 'https://picsum.photos/seed/pinterest-demo-02/700/900', array['00000000-0000-4000-8000-000000000114']::uuid[], 'Fotografía de diseño e inspiración'),
  ('00000000-0000-4000-8000-000000000303', '00000000-0000-4000-8000-000000000201', 'Inspiración visual 03', 'Descubrí, guardá y compartí imágenes.', 'https://picsum.photos/seed/pinterest-demo-03/700/1100', array['00000000-0000-4000-8000-000000000111']::uuid[], 'Fotografía para explorar'),
  ('00000000-0000-4000-8000-000000000304', '00000000-0000-4000-8000-000000000201', 'Inspiración visual 04', 'Un detalle para tu colección.', 'https://picsum.photos/seed/pinterest-demo-04/700/850', array['00000000-0000-4000-8000-000000000118']::uuid[], 'Fotografía de naturaleza'),
  ('00000000-0000-4000-8000-000000000305', '00000000-0000-4000-8000-000000000201', 'Inspiración visual 05', 'Ideas para crear algo nuevo.', 'https://picsum.photos/seed/pinterest-demo-05/700/1050', array['00000000-0000-4000-8000-000000000116']::uuid[], 'Fotografía de inspiración para el hogar'),
  ('00000000-0000-4000-8000-000000000306', '00000000-0000-4000-8000-000000000201', 'Inspiración visual 06', 'Encontrá más ideas en el feed.', 'https://picsum.photos/seed/pinterest-demo-06/700/950', array['00000000-0000-4000-8000-000000000103']::uuid[], 'Fotografía de inspiración tecnológica'),
  ('00000000-0000-4000-8000-000000000307', '00000000-0000-4000-8000-000000000201', 'Inspiración visual 07', 'Explorá esta imagen y sus detalles.', 'https://picsum.photos/seed/pinterest-demo-07/700/1150', array['00000000-0000-4000-8000-000000000113']::uuid[], 'Fotografía artística'),
  ('00000000-0000-4000-8000-000000000308', '00000000-0000-4000-8000-000000000201', 'Inspiración visual 08', 'Sumá tus propias ideas al proyecto.', 'https://picsum.photos/seed/pinterest-demo-08/700/900', array['00000000-0000-4000-8000-000000000111']::uuid[], 'Fotografía de viaje')
on conflict (id) do nothing;

insert into public.boards (id, user_id, name, description) values
  ('00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000000201', 'Ideas creativas', 'Imágenes para inspirarse.'),
  ('00000000-0000-4000-8000-000000000402', '00000000-0000-4000-8000-000000000201', 'Viajes', 'Lugares e ideas para explorar.'),
  ('00000000-0000-4000-8000-000000000403', '00000000-0000-4000-8000-000000000201', 'Espacios', 'Detalles y ambientes para guardar.')
on conflict (id) do nothing;

insert into public.board_posts (board_id, post_id) values
  ('00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000000301'),
  ('00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000000302'),
  ('00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000000307'),
  ('00000000-0000-4000-8000-000000000402', '00000000-0000-4000-8000-000000000303'),
  ('00000000-0000-4000-8000-000000000402', '00000000-0000-4000-8000-000000000308'),
  ('00000000-0000-4000-8000-000000000403', '00000000-0000-4000-8000-000000000304'),
  ('00000000-0000-4000-8000-000000000403', '00000000-0000-4000-8000-000000000305')
on conflict (board_id, post_id) do nothing;
