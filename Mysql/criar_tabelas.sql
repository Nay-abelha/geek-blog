
CREATE DATABASE IF NOT EXISTS geek
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE geek;

-- =========================================
-- 1. TABELA DE USUARIOS
-- =========================================

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'autor',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =========================================
-- 2. TABELA DE CATEGORIAS
-- =========================================

CREATE TABLE IF NOT EXISTS categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL UNIQUE,
    slug VARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;

-- =========================================
-- 3. TABELA DE POSTS
-- =========================================

CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    conteudo TEXT NOT NULL,
    imagem_capa_url VARCHAR(500),
    autor_id INT NULL,
    categoria_id INT NULL,
    status VARCHAR(20) DEFAULT 'rascunho',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_posts_usuarios
        FOREIGN KEY (autor_id)
        REFERENCES usuarios(id)
        ON DELETE SET NULL,

    CONSTRAINT fk_posts_categorias
        FOREIGN KEY (categoria_id)
        REFERENCES categorias(id)
        ON DELETE SET NULL
) ENGINE=InnoDB;

-- =========================================
-- 4. QUADRINHOS MONITORADOS
-- =========================================

CREATE TABLE IF NOT EXISTS quadrinhos_monitorados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    editora VARCHAR(100),
    isbn VARCHAR(20),
    ativo BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =========================================
-- 5. HISTORICO DE PRECOS
-- =========================================

CREATE TABLE IF NOT EXISTS precos_quadrinhos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quadrinho_id INT NOT NULL,
    loja VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    url VARCHAR(1000),
    data_consulta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_precos_quadrinho_data
        (quadrinho_id, data_consulta),

    CONSTRAINT fk_precos_quadrinhos
        FOREIGN KEY (quadrinho_id)
        REFERENCES quadrinhos_monitorados(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================================
-- 6. PROMOCOES DETECTADAS
-- =========================================

CREATE TABLE IF NOT EXISTS promocoes_quadrinhos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quadrinho_id INT NOT NULL,
    loja VARCHAR(100) NOT NULL,
    preco_anterior DECIMAL(10,2),
    preco_atual DECIMAL(10,2) NOT NULL,
    desconto_percentual DECIMAL(5,2),
    url VARCHAR(1000),
    detectada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_promocoes_quadrinho_data
        (quadrinho_id, detectada_em),

    CONSTRAINT fk_promocoes_quadrinhos
        FOREIGN KEY (quadrinho_id)
        REFERENCES quadrinhos_monitorados(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================================
-- 7. CADASTRO DE HQS PARA TESTE
-- =========================================

INSERT INTO quadrinhos_monitorados
    (titulo, editora, isbn)
SELECT
    'Batman: Ano Um',
    'DC Comics',
    NULL
WHERE NOT EXISTS (
    SELECT 1
    FROM quadrinhos_monitorados
    WHERE titulo = 'Batman: Ano Um'
);

-- =========================================
-- 8. CONFERIR AS TABELAS
-- =========================================

SHOW TABLES;

SELECT *
FROM quadrinhos_monitorados;
