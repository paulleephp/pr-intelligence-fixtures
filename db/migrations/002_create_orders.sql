CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  sku TEXT NOT NULL REFERENCES products (sku),
  quantity INTEGER NOT NULL
);
