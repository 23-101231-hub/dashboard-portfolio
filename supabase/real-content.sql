begin;

alter table public.projects add column if not exists case_study_url text;
alter table public.categories add column if not exists updated_at timestamptz not null default now();
drop trigger if exists categories_updated_at on public.categories;
create trigger categories_updated_at before update on public.categories for each row execute function public.fofa_set_updated_at();
alter table public.tools add column if not exists slug text, add column if not exists use_case text, add column if not exists color text;
alter table public.contact_messages add column if not exists read_at timestamptz;

create table if not exists public.activity_log (
  activity_id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.admins(user_id) on delete set null,
  action text not null,
  entity text not null check (entity in ('project','category','tool','message')),
  entity_id uuid,
  label text not null,
  created_at timestamptz not null default now()
);
alter table public.activity_log enable row level security;
drop policy if exists fofa_activity_admin_manage on public.activity_log;
create policy fofa_activity_admin_manage on public.activity_log for all to authenticated using ((select public.fofa_is_admin())) with check ((select public.fofa_is_admin()));

drop table if exists public.project;

insert into storage.buckets (id, name, public) values ('portfolio', 'portfolio', true) on conflict (id) do update set public = true;
drop policy if exists fofa_portfolio_admin_insert on storage.objects;
drop policy if exists fofa_portfolio_admin_update on storage.objects;
drop policy if exists fofa_portfolio_admin_delete on storage.objects;
create policy fofa_portfolio_admin_insert on storage.objects for insert to authenticated with check (bucket_id = 'portfolio' and (select public.fofa_is_admin()));
create policy fofa_portfolio_admin_update on storage.objects for update to authenticated using (bucket_id = 'portfolio' and (select public.fofa_is_admin()));
create policy fofa_portfolio_admin_delete on storage.objects for delete to authenticated using (bucket_id = 'portfolio' and (select public.fofa_is_admin()));

delete from public.activity_log;
delete from public.case_study_sections;
delete from public.project_images;
delete from public.project_tools;
delete from public.projects;
delete from public.categories;
delete from public.tools;
delete from public.contact_messages;

insert into public.categories (name, slug, description, display_order, created_at, updated_at) values
('UX/UI', 'ux-ui', 'Websites, mobile apps, smart TV and smart watch interfaces designed in Figma.', 1, '2026-01-04T10:10:00Z', '2026-01-04T10:10:00Z'),
('Branding', 'branding', 'Visual identities applied to real things: posters, merch and print.', 2, '2026-01-04T10:12:00Z', '2026-01-04T10:12:00Z'),
('Photography', 'photography', 'Portrait, street and product photography, edited in Photoshop.', 3, '2026-01-04T10:14:00Z', '2026-01-04T10:14:00Z'),
('3D Modelling', '3d-modelling', 'Objects and spaces modelled, textured and rendered in Blender.', 4, '2026-01-04T10:16:00Z', '2026-01-04T10:16:00Z');

insert into public.tools (name, slug, type, use_case, color) values
('Figma', 'figma', 'design', 'UX/UI & prototypes', '#a259ff'),
('Photoshop', 'photoshop', 'design', 'Photo editing & design', '#31a8ff'),
('Illustrator', 'illustrator', 'design', 'Logos & illustrations', '#ff9a00'),
('After Effects', 'after-effects', 'video', 'Motion', '#9999ff'),
('Premiere', 'premiere', 'video', 'Video editing', '#9999ff'),
('CapCut', 'capcut', 'video', 'Reels', '#ffffff'),
('VS Code', 'vs-code', 'development', 'Writing code', '#0098ff'),
('React', 'react', 'development', 'Building websites', '#61dafb'),
('Blender', 'blender', '3d', '3D modelling', '#f5792a');

insert into public.projects (admin_id, category_id, title, slug, short_description, description, project_type, case_study_layout, thumbnail_path, live_url, case_study_url, status, is_featured, display_order, published_at, created_at, updated_at)
select 'c7619005-4f74-4ba1-a230-691d575fe538'::uuid, c.category_id, v.title, v.slug, v.tagline, v.description, v.platform, v.layout, v.thumb, v.live, v.cs, 'published', v.featured, v.ord, v.updated::timestamptz, v.created::timestamptz, v.updated::timestamptz
from (values
('ux-ui', 'Burger House', 'burger-house', 'See it. Feel it. Crave it. Order it.', 'A website for Burger House, a burger restaurant. The home page puts a single burger in the spotlight on a black table and invites the visitor to click and see what''s inside.', 'Website', 'ux-ui', 'projects/1.jpg', 'https://faridarashad.com/work/1', 'https://faridarashad.com/work/1/case-study', true, 1, '2026-12-05T16:20:00.000Z', '2026-12-14T16:20:00Z'),
('ux-ui', 'APEX Cairo 2026', 'apex-cairo-2026', 'Egypt''s bakery & confectionery exhibition, online.', 'A website for APEX Cairo 2026, an exhibition for bakery, confectionery, food processing and packaging at the Cairo International Convention Center. Visitors can discover exhibitors, explore booth locations and book their visit.', 'Website', 'ux-ui', 'projects/2.jpg', 'https://faridarashad.com/work/2', 'https://faridarashad.com/work/2/case-study', true, 2, '2026-12-03T11:05:00.000Z', '2026-12-12T11:05:00Z'),
('ux-ui', 'Khaliji Store', 'khaliji-store', 'A perfume store where the page wears the scent''s colour.', 'An online store for Khaliji Store, a perfume shop. The hero slider shows one best-selling perfume at a time with its top, heart and base notes: Balas Rose in deep red, and Blue Lavern in teal.', 'Website (e-commerce)', 'ux-ui', 'projects/3.jpg', 'https://faridarashad.com/work/3', 'https://faridarashad.com/work/3/case-study', true, 3, '2026-12-01T09:40:00.000Z', '2026-12-10T09:40:00Z'),
('ux-ui', 'El Andaleeb', 'el-andaleeb', 'A website for the Dark-Skinned Nightingale.', 'A tribute website for Abdel Halim Hafez, known as El Andaleeb El Asmar. It has pages for his songs, films, his journey and photos, and a music player at the top.', 'Website', 'ux-ui', 'projects/5.jpg', 'https://faridarashad.com/work/5', 'https://faridarashad.com/work/5/case-study', true, 4, '2026-11-27T18:30:00.000Z', '2026-12-06T18:30:00Z'),
('ux-ui', 'ASCC Charity', 'ascc-charity', 'A small act from you can change a life today.', 'A website for ASCC, a charity. The home page speaks in English and Arabic, shows a real moment with children, and has two clear ways to help: donate or volunteer.', 'Website', 'ux-ui', 'projects/7.jpg', 'https://faridarashad.com/work/7', 'https://faridarashad.com/work/7/case-study', false, 5, '2026-11-23T13:15:00.000Z', '2026-12-02T13:15:00Z'),
('ux-ui', 'Castle Rescue Quest', 'castle-rescue-quest', 'Four heroes, one castle, one rescue.', 'The start screen of Castle Rescue Quest, a game where four heroes set out to a purple castle on a rescue mission. Settings and sound sit in the corner and the Play button waits at the bottom.', 'Web game', 'ux-ui', 'projects/8.jpg', 'https://faridarashad.com/work/8', 'https://faridarashad.com/work/8/case-study', false, 6, '2026-11-18T10:00:00.000Z', '2026-11-27T10:00:00Z'),
('ux-ui', 'White - McLaren', 'white-mclaren', 'Letters as tall as the car is fast.', 'A website for White, a car showroom. The hero shows a teal McLaren in front of its own name, written in huge tall letters, with pages for models, about, contact and a gallery.', 'Website', 'ux-ui', 'projects/11.jpg', 'https://faridarashad.com/work/11', 'https://faridarashad.com/work/11/case-study', false, 7, '2026-11-13T15:45:00.000Z', '2026-11-22T15:45:00Z'),
('ux-ui', 'Sauce', 'sauce', 'It''s getting saucy!', 'A website for Sauce, a fast-food restaurant: burgers, fried chicken, noodles and dips. There''s a menu, table reservation and login.', 'Website', 'ux-ui', 'projects/16.jpg', 'https://faridarashad.com/work/16', 'https://faridarashad.com/work/16/case-study', false, 8, '2026-11-09T12:10:00.000Z', '2026-11-18T12:10:00Z'),
('ux-ui', 'Bakery App', 'bakery-app', 'Fresh bakeries, in your pocket.', 'The onboarding of a bakery app: an almond croissant, cut open with honey, falls across a cream screen, then a deep red wave carries the message and invites you to book a visit and explore the booths.', 'Mobile app (iOS & Android)', 'ux-ui', 'projects/d-bakery.jpg', 'https://faridarashad.com/work/bakery-app', 'https://faridarashad.com/work/bakery-app/case-study', false, 9, '2026-11-03T09:20:00.000Z', '2026-11-12T09:20:00Z'),
('ux-ui', 'Kobayet Erq Sous', 'kobayet-erq-sous', 'A cold cup of Erq Sous in Khan el-Khalili.', 'The start screen of Kobayet Erq Sous, a mobile game. An Erq Sous seller in a fez stands in a lantern-lit street in Khan el-Khalili at night, holding up a cup, with two buttons: let''s go and how to play.', 'Mobile game', 'ux-ui', 'projects/d-erqsous.jpg', 'https://faridarashad.com/work/erq-sous-game', 'https://faridarashad.com/work/erq-sous-game/case-study', false, 10, '2026-10-28T17:00:00.000Z', '2026-11-06T17:00:00Z'),
('ux-ui', 'University App', 'university-app', 'Your campus, one sign-in away.', 'The sign-in screen of a university app. An illustrated purple campus fills the top, and a wave reveals the form: Sign in and Sign up tabs, email and password, and options to create an account or continue as a guest.', 'Mobile app', 'ux-ui', 'projects/d-uni.jpg', 'https://faridarashad.com/work/university-app', 'https://faridarashad.com/work/university-app/case-study', false, 11, '2026-10-21T11:30:00.000Z', '2026-10-30T11:30:00Z'),
('ux-ui', 'Smart TV', 'smart-tv', 'Everything you watch and listen to, on one screen.', 'An interface for a smart TV: a home screen that greets you by name with recent shows, the weather and connected devices; a music player with album covers in a carousel; series and movies pages; and a song list.', 'Smart TV', 'ux-ui', 'projects/d-tv.jpg', 'https://faridarashad.com/work/smart-tv', 'https://faridarashad.com/work/smart-tv/case-study', false, 12, '2026-10-15T14:00:00.000Z', '2026-10-24T14:00:00Z'),
('ux-ui', 'Smart Watch', 'smart-watch', 'Small screen, big ideas.', 'An interface for a smart watch: an app grid, a notifications list, a round menu you swipe through, and two watch faces, one with heart rate and steps and one minimal with the date.', 'Smart watch', 'ux-ui', 'projects/d-watch.jpg', 'https://faridarashad.com/work/smart-watch', 'https://faridarashad.com/work/smart-watch/case-study', false, 13, '2026-10-09T10:45:00.000Z', '2026-10-18T10:45:00Z'),
('branding', 'Dahab - Poster 02', 'dahab-poster-02', 'Dahab, painted.', 'A travel poster for Dahab in South Sinai: the red mountains, the blue sea and the sky, with the name in English and Arabic. Shown framed on a wall.', 'Poster', 'branding', 'projects/b2.jpg', 'https://faridarashad.com/work/dahab-poster-2', 'https://faridarashad.com/work/dahab-poster-2/case-study', false, 14, '2026-10-02T16:30:00.000Z', '2026-10-11T16:30:00Z'),
('branding', 'Dahab - Mug', 'dahab-mug', 'The Red Sea, on your morning coffee.', 'A mug for the Dahab set: a simple mark that works on a small object and feels like the sea, matching the Dahab poster.', 'Merch', 'branding', 'projects/b3.jpg', 'https://faridarashad.com/work/dahab-mug', 'https://faridarashad.com/work/dahab-mug/case-study', false, 15, '2026-09-26T12:00:00.000Z', '2026-10-05T12:00:00Z'),
('branding', 'Farida''s Floral - Business Cards (Green)', 'floral-cards-green', 'Elegant like the flowers.', 'Business cards for Farida''s Floral Decoration: an F monogram in a soft frame on a dark olive front, with the contact details and a QR code on a light back.', 'Print', 'branding', 'projects/b10.jpg', 'https://faridarashad.com/work/floral-cards-green', 'https://faridarashad.com/work/floral-cards-green/case-study', false, 16, '2026-09-19T09:10:00.000Z', '2026-09-28T09:10:00Z'),
('branding', 'Farida''s Floral - Business Cards (Pink)', 'floral-cards-pink', 'The same brand, in blush.', 'The same card, the same monogram and the same layout in dusty rose instead of olive: a softer version of the Farida''s Floral identity.', 'Print', 'branding', 'projects/b11.jpg', 'https://faridarashad.com/work/floral-cards-pink', 'https://faridarashad.com/work/floral-cards-pink/case-study', false, 17, '2026-09-13T15:20:00.000Z', '2026-09-22T15:20:00Z'),
('3d-modelling', 'Land Design Group Booth', 'land-design-booth', 'A booth that bends like wood.', 'A 3D model of an exhibition booth for Land Design Group. A curved wooden shell wraps around a small lounge with two rounded leather armchairs and a round table, and two branded counters stand at the entrance.', 'Exhibition booth', '3d', 'projects/d-booth.jpg', 'https://faridarashad.com/work/land-design-booth', 'https://faridarashad.com/work/land-design-booth/case-study', false, 18, '2026-09-05T13:40:00.000Z', '2026-09-14T13:40:00Z'),
('3d-modelling', 'Perfume Bottle', 'perfume-bottle', 'Glass, light and a little pink.', 'A 3D render of a perfume bottle: thick clear glass, pink perfume inside and a red cap, on a white table by a window with plants.', 'Product render', '3d', 'projects/d-perfume.jpg', 'https://faridarashad.com/work/perfume-bottle', 'https://faridarashad.com/work/perfume-bottle/case-study', false, 19, '2026-08-28T11:00:00.000Z', '2026-09-06T11:00:00Z'),
('3d-modelling', 'Drone', 'drone', 'Four propellers, one clean shape.', 'A 3D model of a drone: a clear, balanced shape shown in a clean studio shot, with a brand mark on the product.', 'Product model', '3d', 'projects/d-drone.jpg', 'https://faridarashad.com/work/drone', 'https://faridarashad.com/work/drone/case-study', false, 20, '2026-08-20T10:30:00.000Z', '2026-08-29T10:30:00Z'),
('photography', 'Village Lane', 'photo-village-lane', 'Street photography.', 'A quiet village lane photographed in soft daylight.', 'Photography', 'photography', 'projects/photo1.jpg', 'https://faridarashad.com/work/photo-village-lane', null, false, 21, '2026-08-11T08:00:00.000Z', '2026-08-20T08:00:00Z'),
('photography', 'Black Headscarf', 'photo-black-headscarf', 'Portrait photography.', 'A portrait in a black headscarf, shot with natural light.', 'Photography', 'photography', 'projects/photo2.jpg', 'https://faridarashad.com/work/photo-black-headscarf', null, false, 22, '2026-08-05T08:00:00.000Z', '2026-08-14T08:00:00Z'),
('photography', 'Pink Coat', 'photo-pink-coat', 'Portrait photography.', 'A portrait in a pink coat, edited to keep the colour bold.', 'Photography', 'photography', 'projects/photo3.jpg', 'https://faridarashad.com/work/photo-pink-coat', null, false, 23, '2026-07-30T08:00:00.000Z', '2026-08-08T08:00:00Z'),
('photography', 'Strawberry Splash', 'photo-strawberry-splash', 'Product photography.', 'A product shot of strawberries caught mid-splash.', 'Photography', 'photography', 'projects/photo4.jpg', 'https://faridarashad.com/work/photo-strawberry-splash', null, false, 24, '2026-07-23T08:00:00.000Z', '2026-08-01T08:00:00Z')
) as v(cat, title, slug, tagline, description, platform, layout, thumb, live, cs, featured, ord, created, updated)
join public.categories c on c.slug = v.cat;

insert into public.project_images (project_id, image_path, alt_text, image_type, display_order)
select p.project_id, v.path, v.alt, 'gallery', v.ord from (values
('burger-house', 'projects/gallery/site-1.jpg', 'Burger House - image 1', 1),
('apex-cairo-2026', 'projects/gallery/site-2.jpg', 'APEX Cairo 2026 - image 1', 1),
('khaliji-store', 'projects/gallery/site-3.jpg', 'Khaliji Store - image 1', 1),
('khaliji-store', 'projects/gallery/site-4.jpg', 'Khaliji Store - image 2', 2),
('el-andaleeb', 'projects/gallery/site-5.jpg', 'El Andaleeb - image 1', 1),
('ascc-charity', 'projects/gallery/site-7.jpg', 'ASCC Charity - image 1', 1),
('castle-rescue-quest', 'projects/gallery/site-8.jpg', 'Castle Rescue Quest - image 1', 1),
('white-mclaren', 'projects/gallery/site-11.jpg', 'White - McLaren - image 1', 1),
('sauce', 'projects/gallery/site-16.jpg', 'Sauce - image 1', 1),
('bakery-app', 'projects/gallery/bakery.jpg', 'Bakery App - image 1', 1),
('kobayet-erq-sous', 'projects/gallery/erqsous.jpg', 'Kobayet Erq Sous - image 1', 1),
('university-app', 'projects/gallery/uni.jpg', 'University App - image 1', 1),
('smart-tv', 'projects/gallery/tv-1.jpg', 'Smart TV - image 1', 1),
('smart-tv', 'projects/gallery/tv-2.jpg', 'Smart TV - image 2', 2),
('smart-tv', 'projects/gallery/tv-3.jpg', 'Smart TV - image 3', 3),
('smart-tv', 'projects/gallery/tv-4.jpg', 'Smart TV - image 4', 4),
('smart-tv', 'projects/gallery/tv-5.jpg', 'Smart TV - image 5', 5),
('smart-watch', 'projects/gallery/watch-1.jpg', 'Smart Watch - image 1', 1),
('smart-watch', 'projects/gallery/watch-2.jpg', 'Smart Watch - image 2', 2),
('smart-watch', 'projects/gallery/watch-3.jpg', 'Smart Watch - image 3', 3),
('smart-watch', 'projects/gallery/watch-4.jpg', 'Smart Watch - image 4', 4),
('smart-watch', 'projects/gallery/watch-5.jpg', 'Smart Watch - image 5', 5),
('dahab-poster-02', 'projects/gallery/brand-b2.jpg', 'Dahab - Poster 02 - image 1', 1),
('dahab-mug', 'projects/gallery/brand-b3.jpg', 'Dahab - Mug - image 1', 1),
('floral-cards-green', 'projects/gallery/brand-b10.jpg', 'Farida''s Floral - Business Cards (Green) - image 1', 1),
('floral-cards-pink', 'projects/gallery/brand-b11.jpg', 'Farida''s Floral - Business Cards (Pink) - image 1', 1),
('land-design-booth', 'projects/gallery/booth-1.jpg', 'Land Design Group Booth - image 1', 1),
('land-design-booth', 'projects/gallery/booth-2.jpg', 'Land Design Group Booth - image 2', 2),
('land-design-booth', 'projects/gallery/booth-3.jpg', 'Land Design Group Booth - image 3', 3),
('land-design-booth', 'projects/gallery/booth-4.jpg', 'Land Design Group Booth - image 4', 4),
('land-design-booth', 'projects/gallery/booth-5.jpg', 'Land Design Group Booth - image 5', 5),
('perfume-bottle', 'projects/gallery/perfume.jpg', 'Perfume Bottle - image 1', 1),
('drone', 'projects/gallery/drone.jpg', 'Drone - image 1', 1),
('photo-village-lane', 'projects/photo1.jpg', 'Village Lane', 1),
('photo-black-headscarf', 'projects/photo2.jpg', 'Black Headscarf', 1),
('photo-pink-coat', 'projects/photo3.jpg', 'Pink Coat', 1),
('photo-strawberry-splash', 'projects/photo4.jpg', 'Strawberry Splash', 1)
) as v(slug, path, alt, ord) join public.projects p on p.slug = v.slug;

insert into public.project_tools (project_id, tool_id)
select p.project_id, t.tool_id from (values
('burger-house', 'figma'),
('apex-cairo-2026', 'figma'),
('khaliji-store', 'figma'),
('el-andaleeb', 'figma'),
('ascc-charity', 'figma'),
('castle-rescue-quest', 'figma'),
('castle-rescue-quest', 'vs-code'),
('castle-rescue-quest', 'react'),
('white-mclaren', 'figma'),
('sauce', 'figma'),
('sauce', 'vs-code'),
('bakery-app', 'figma'),
('kobayet-erq-sous', 'figma'),
('university-app', 'figma'),
('smart-tv', 'figma'),
('smart-watch', 'figma'),
('dahab-poster-02', 'illustrator'),
('dahab-poster-02', 'photoshop'),
('dahab-mug', 'illustrator'),
('dahab-mug', 'photoshop'),
('floral-cards-green', 'illustrator'),
('floral-cards-green', 'photoshop'),
('floral-cards-pink', 'illustrator'),
('floral-cards-pink', 'photoshop'),
('land-design-booth', 'blender'),
('perfume-bottle', 'blender'),
('drone', 'blender'),
('photo-village-lane', 'photoshop'),
('photo-black-headscarf', 'photoshop'),
('photo-pink-coat', 'photoshop'),
('photo-strawberry-splash', 'photoshop')
) as v(p, t) join public.projects p on p.slug = v.p join public.tools t on t.slug = v.t;

insert into public.contact_messages (assigned_admin_id, sender_name, sender_email, subject, message, status, created_at, read_at) values
('c7619005-4f74-4ba1-a230-691d575fe538', 'Nour Hassan', 'nour.hassan@gmail.com', 'Hello from Nour Hassan', 'Hi Farida, I''m opening a small specialty café in Zamalek in February and I need a full brand identity: logo, menu, cups and the signage. I loved the Dahab set. Are you available for a call this week?', 'unread', '2026-12-17T19:42:00Z', null),
('c7619005-4f74-4ba1-a230-691d575fe538', 'Omar Khaled', 'omar.khaled@nilecode.io', 'Hello from Omar Khaled', 'Hello! We''re a small team building a booking app for clinics in Cairo. We have the flows ready and need someone for the UI and a clickable Figma prototype. Your University App is very close to the style we want.', 'unread', '2026-12-16T11:08:00Z', null),
('c7619005-4f74-4ba1-a230-691d575fe538', 'Mariam Adel', 'mariam.adel@outlook.com', 'Hello from Mariam Adel', 'Hi, I saw your Pink Coat portrait and I''d love to book an editorial portrait session for my clothing brand''s winter lookbook. Around 15 looks, outdoors if possible.', 'read', '2026-12-14T15:30:00Z', '2026-12-14T18:02:00Z'),
('c7619005-4f74-4ba1-a230-691d575fe538', 'Youssef Samir', 'y.samir@landdesign.eg', 'Hello from Youssef Samir', 'Farida, the booth renders were a hit at the exhibition. We have two more booths for APEX next year and want the same curved wood look. Can you send your rates?', 'read', '2026-12-09T10:15:00Z', '2026-12-09T12:40:00Z'),
('c7619005-4f74-4ba1-a230-691d575fe538', 'Salma Mostafa', 'salma.mostafa@gmail.com', 'Hello from Salma Mostafa', 'Hi! I''m a design student and your portfolio is so inspiring. Which course did you take to learn Blender? Thank you!', 'archived', '2026-11-30T21:05:00Z', '2026-12-01T09:00:00Z'),
('c7619005-4f74-4ba1-a230-691d575fe538', 'Karim Fathy', 'karim@saucegrill.com', 'Hello from Karim Fathy', 'Hey Farida, we want to add online ordering to the Sauce website: cart, checkout and order tracking. Can we meet next week to talk about phase 2?', 'read', '2026-11-25T13:50:00Z', '2026-11-25T16:20:00Z');

commit;

select (select count(*) from public.categories) categories, (select count(*) from public.tools) tools, (select count(*) from public.projects) projects, (select count(*) from public.project_images) images, (select count(*) from public.project_tools) project_tools, (select count(*) from public.contact_messages) messages;
