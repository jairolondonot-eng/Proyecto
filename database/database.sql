CREATE DATABASE IF NOT EXISTS stocksync_db;
USE stocksync_db;

CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    precio DECIMAL(10, 2) NOT NULL,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO productos (codigo, nombre, categoria, stock, precio) VALUES
('PRD-001', 'Laptop Empresarial Core i7', 'Computo', 15, 3200000.00),
('PRD-002', 'Monitor IPS 24 Pulgadas', 'Perifericos', 28, 650000.00),
('PRD-003', 'Teclado Mecanico Inalambrico', 'Accesorios', 40, 210000.00);
