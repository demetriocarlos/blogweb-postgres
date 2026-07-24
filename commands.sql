 -- Creación de la tabla blogs
CREATE TABLE blogs (
  id SERIAL PRIMARY KEY,
  author text,
  url text NOT NULL,
  title text NOT NULL,
  likes int DEFAULT 0
);

-- Inserción de datos iniciales
INSERT INTO blogs (author, url, title, likes) VALUES ('Natalia Campos', 'https://nataliacampos.art/acuarela-principiantes', 'Acuarela para principiantes: lo que nadie te dice', 45);
INSERT INTO blogs (author, url, title, likes) VALUES ('Alberto Flores', 'https://albertoflores.fit/entreno-casa', 'Mi transformación física entrenando en casa sin pesas', 234);

-- Verificación de los datos 
SELECT * FROM blogs;