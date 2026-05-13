/* Enable UUID generation for primary keys */
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

/* Books table stores all inventory items */
CREATE TABLE IF NOT EXISTS books (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  author       TEXT NOT NULL,
  price        INTEGER NOT NULL,
  description  TEXT,
  cover_image  TEXT,
  stock        INTEGER DEFAULT 0,
  created_at   TIMESTAMP DEFAULT NOW()
);

/* Orders table stores every purchase attempt */
CREATE TABLE IF NOT EXISTS orders (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_number       TEXT NOT NULL,
  amount             INTEGER NOT NULL,
  status             TEXT NOT NULL DEFAULT 'PENDING',
  mpesa_checkout_id  TEXT,
  created_at         TIMESTAMP DEFAULT NOW()
);

/* Sample books so the site is not empty when you first run it */
INSERT INTO books (title, author, price, description, stock) VALUES
  ('Things Fall Apart', 'Chinua Achebe', 750, 'A landmark African novel about the clash of cultures and the tragic downfall of a hero.', 15),
  ('Americanah', 'Chimamanda Ngozi Adichie', 850, 'A powerful story of race, identity and love across continents.', 10),
  ('Atomic Habits', 'James Clear', 1200, 'A proven framework for building good habits and breaking bad ones.', 12),
  ('Educated', 'Tara Westover', 980, 'A memoir about a young woman who grows up in a survivalist family and eventually earns a PhD.', 8),
  ('Homegoing', 'Yaa Gyasi', 920, 'An epic novel tracing two Ghanaian half-sisters and their descendants across three centuries.', 7),
  ('Weep Not Child', 'Ngugi wa Thiongo', 700, 'The first major novel in English by an East African author.', 9),
  ('Purple Hibiscus', 'Chimamanda Ngozi Adichie', 780, 'A story of a privileged Nigerian family torn apart by religious fanaticism.', 6),
  ('The Midnight Library', 'Matt Haig', 1100, 'A novel about all the choices that go into a life well lived.', 11);
