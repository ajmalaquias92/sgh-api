-- Insere o utilizador administrador inicial (MASTER) caso ainda não exista
-- Senha padrão: Admin@1234 (encriptada com BCrypt)
INSERT INTO users (
    id,
    name,
    username,
    email,
    password,
    role,
    created_at,
    updated_at
)
SELECT
    UUID_TO_BIN('00000000-0000-0000-0000-000000000001'),
    'Administrador Master',
    'admin.sgh',
    'admin@sgh.com',
    '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMxs.AQubh4a',
    'MASTER',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
FROM DUAL
WHERE NOT EXISTS (
    SELECT 1 FROM users WHERE username = 'admin.sgh' OR email = 'admin@sgh.com'
);
