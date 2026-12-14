-- Stable IDs make the demo seed reproducible across local and hosted databases.
insert into public.genders (id, name) values
  ('00000000-0000-4000-8000-000000000001', 'Female'),
  ('00000000-0000-4000-8000-000000000002', 'Male'),
  ('00000000-0000-4000-8000-000000000003', 'Nonbinary');

insert into public.languages (id, name, abbreviation) values
  ('00000000-0000-4000-8000-000000000011', 'Español', 'es'),
  ('00000000-0000-4000-8000-000000000012', 'English', 'en'),
  ('00000000-0000-4000-8000-000000000013', 'Português', 'pt');

insert into public.countries (id, prefix, name) values
  ('00000000-0000-4000-8000-000000000021', 'AR', 'Argentina'),
  ('00000000-0000-4000-8000-000000000022', 'BR', 'Brasil'),
  ('00000000-0000-4000-8000-000000000023', 'CL', 'Chile'),
  ('00000000-0000-4000-8000-000000000024', 'UY', 'Uruguay'),
  ('00000000-0000-4000-8000-000000000025', 'PY', 'Paraguay'),
  ('00000000-0000-4000-8000-000000000026', 'BO', 'Bolivia'),
  ('00000000-0000-4000-8000-000000000027', 'MX', 'México'),
  ('00000000-0000-4000-8000-000000000028', 'US', 'Estados Unidos'),
  ('00000000-0000-4000-8000-000000000029', 'ES', 'España'),
  ('00000000-0000-4000-8000-000000000030', 'CO', 'Colombia'),
  ('00000000-0000-4000-8000-000000000031', 'PE', 'Perú'),
  ('00000000-0000-4000-8000-000000000032', 'CA', 'Canadá');

insert into public.categories (id, name, poster) values
  ('00000000-0000-4000-8000-000000000101', 'Sports', 'https://picsum.photos/seed/pinterest-sports/800/600'),
  ('00000000-0000-4000-8000-000000000102', 'Health', 'https://picsum.photos/seed/pinterest-health/800/600'),
  ('00000000-0000-4000-8000-000000000103', 'Technology', 'https://picsum.photos/seed/pinterest-technology/800/600'),
  ('00000000-0000-4000-8000-000000000104', 'Entertainment', 'https://picsum.photos/seed/pinterest-entertainment/800/600'),
  ('00000000-0000-4000-8000-000000000105', 'Food', 'https://picsum.photos/seed/pinterest-food/800/600'),
  ('00000000-0000-4000-8000-000000000106', 'Desserts', 'https://picsum.photos/seed/pinterest-desserts/800/600'),
  ('00000000-0000-4000-8000-000000000107', 'Haircuts', 'https://picsum.photos/seed/pinterest-haircuts/800/600'),
  ('00000000-0000-4000-8000-000000000108', 'Vehicles', 'https://picsum.photos/seed/pinterest-vehicles/800/600'),
  ('00000000-0000-4000-8000-000000000109', 'Beauty', 'https://picsum.photos/seed/pinterest-beauty/800/600'),
  ('00000000-0000-4000-8000-000000000110', 'Fashion', 'https://picsum.photos/seed/pinterest-fashion/800/600'),
  ('00000000-0000-4000-8000-000000000111', 'Travel', 'https://picsum.photos/seed/pinterest-travel/800/600'),
  ('00000000-0000-4000-8000-000000000112', 'Tattoos', 'https://picsum.photos/seed/pinterest-tattoos/800/600'),
  ('00000000-0000-4000-8000-000000000113', 'Art', 'https://picsum.photos/seed/pinterest-art/800/600'),
  ('00000000-0000-4000-8000-000000000114', 'Design', 'https://picsum.photos/seed/pinterest-design/800/600'),
  ('00000000-0000-4000-8000-000000000115', 'Quotes', 'https://picsum.photos/seed/pinterest-quotes/800/600'),
  ('00000000-0000-4000-8000-000000000116', 'Home Decoration', 'https://picsum.photos/seed/pinterest-home/800/600'),
  ('00000000-0000-4000-8000-000000000117', 'Animals', 'https://picsum.photos/seed/pinterest-animals/800/600'),
  ('00000000-0000-4000-8000-000000000118', 'Nature', 'https://picsum.photos/seed/pinterest-nature/800/600'),
  ('00000000-0000-4000-8000-000000000119', 'Funny', 'https://picsum.photos/seed/pinterest-funny/800/600'),
  ('00000000-0000-4000-8000-000000000120', 'Love', 'https://picsum.photos/seed/pinterest-love/800/600'),
  ('00000000-0000-4000-8000-000000000121', 'Wallpapers', 'https://picsum.photos/seed/pinterest-wallpapers/800/600'),
  ('00000000-0000-4000-8000-000000000122', 'Anime', 'https://picsum.photos/seed/pinterest-anime/800/600'),
  ('00000000-0000-4000-8000-000000000123', 'Drinks', 'https://picsum.photos/seed/pinterest-drinks/800/600');
