-- Criação do banco de dados e uso
CREATE DATABASE IF NOT EXISTS estacione_facil
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE estacione_facil;

-- Tabela de estacionamentos
CREATE TABLE IF NOT EXISTS estacionamentos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    endereco VARCHAR(255) NOT NULL,
    tipo ENUM('shopping', 'rua', 'outro') NOT NULL,
    latitude DECIMAL(10,8) NOT NULL,
    longitude DECIMAL(11,8) NOT NULL,
    preco DECIMAL(6,2) NOT NULL DEFAULT 0.00,
    capacidade_total INT NOT NULL DEFAULT 0,
    vagas_livres INT NOT NULL DEFAULT 0,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabela de reservas
CREATE TABLE IF NOT EXISTS reservas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    estacionamento_id INT NOT NULL,
    data_reserva DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status ENUM('ativa', 'cancelada', 'concluida') DEFAULT 'ativa',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (estacionamento_id) REFERENCES estacionamentos(id) ON DELETE CASCADE
);

-- Índices para performance
CREATE INDEX idx_nome_estacionamento ON estacionamentos(nome);
CREATE INDEX idx_tipo_estacionamento ON estacionamentos(tipo);
CREATE INDEX idx_localizacao_estacionamento ON estacionamentos(latitude, longitude);

-- Usuário de acesso ao banco
CREATE USER IF NOT EXISTS 'estacione'@'localhost' IDENTIFIED BY '123456';
GRANT ALL PRIVILEGES ON estacione_facil.* TO 'estacione'@'localhost';
FLUSH PRIVILEGES;