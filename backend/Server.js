require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
  host: 'localhost',
  user: 'estacione',
  password: '123456',
  database: 'estacione_facil',
};
const pool = mysql.createPool(dbConfig);

// Servir arquivos estáticos do frontend
app.use(express.static(path.join(__dirname, '../frontend web')));
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend web/index.html'));
});

// Cadastro de usuário
app.post('/api/usuarios', async (req, res) => {
  try {
    const { nome, usuario, email, senha } = req.body;
    if (!nome || !usuario || !email || !senha) {
      return res.status(400).json({ sucesso: false, erro: 'Nome, usuário, email e senha são obrigatórios.' });
    }
    if (senha.length < 8 || !/\d/.test(senha) || !/[A-Za-z]/.test(senha)) {
      return res.status(400).json({ sucesso: false, erro: 'A senha deve ter pelo menos 8 caracteres, letras e números.' });
    }
    const [existe] = await pool.query(
      'SELECT id FROM usuarios WHERE usuario = ? OR email = ?',
      [usuario, email]
    );
    if (existe.length > 0) {
      return res.status(409).json({ sucesso: false, erro: 'Usuário ou e-mail já cadastrado.' });
    }
    const senhaHash = await bcrypt.hash(senha, 10);
    const sql = `INSERT INTO usuarios (nome, usuario, email, senha_hash) VALUES (?, ?, ?, ?)`;
    const [result] = await pool.query(sql, [nome, usuario, email, senhaHash]);
    res.json({ sucesso: true, id: result.insertId, mensagem: 'Usuário cadastrado com sucesso.' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ sucesso: false, erro: 'Usuário ou e-mail já cadastrado.' });
    }
    res.status(500).json({ sucesso: false, erro: 'Erro ao cadastrar usuário.' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  const { email, senha } = req.body;
  if (!email || !senha) {
    return res.status(400).json({ sucesso: false, erro: 'E-mail/Usuário e senha são obrigatórios.' });
  }
  try {
    const [rows] = await pool.query(
      'SELECT * FROM usuarios WHERE email = ? OR usuario = ? LIMIT 1',
      [email, email]
    );
    if (rows.length === 0) {
      return res.status(401).json({ sucesso: false, erro: 'E-mail/Usuário ou senha inválidos.' });
    }
    const usuario = rows[0];
    const senhaCorreta = await bcrypt.compare(senha, usuario.senha_hash);
    if (!senhaCorreta) {
      return res.status(401).json({ sucesso: false, erro: 'E-mail/Usuário ou senha inválidos.' });
    }
    delete usuario.senha_hash;
    const token = jwt.sign(
      { id: usuario.id, usuario: usuario.usuario, email: usuario.email },
      process.env.JWT_SECRET || 'segredo',
      { expiresIn: '2h' }
    );
    res.json({ sucesso: true, usuario, token });
  } catch {
    res.status(500).json({ sucesso: false, erro: 'Erro ao fazer login.' });
  }
});

// Buscar vagas próximas
app.get('/api/vagas-proximas', async (req, res) => {
  const { lat, lng, raio, tipo, preco_min, preco_max, vagas_min } = req.query;
  if (!lat || !lng) {
    return res.status(400).json({ erro: 'Parâmetros lat e lng são obrigatórios.' });
  }
  const raioMetros = parseFloat(raio) || 1000;
  let filtros = '';
  let params = [lat, lng, lat, raioMetros];
  if (tipo) {
    filtros += ' AND tipo = ?';
    params.push(tipo);
  }
  if (preco_min) {
    filtros += ' AND preco >= ?';
    params.push(parseFloat(preco_min));
  }
  if (preco_max) {
    filtros += ' AND preco <= ?';
    params.push(parseFloat(preco_max));
  }
  if (vagas_min) {
    filtros += ' AND vagas_livres >= ?';
    params.push(parseInt(vagas_min));
  }
  try {
    const sql = `
      SELECT id, nome, endereco, tipo, latitude, longitude, preco, capacidade_total, vagas_livres,
      (
        6371000 * acos(
          cos(radians(?)) * cos(radians(latitude)) *
          cos(radians(longitude) - radians(?)) +
          sin(radians(?)) * sin(radians(latitude))
        )
      ) AS distancia
      FROM estacionamentos
      HAVING distancia <= ? ${filtros}
      ORDER BY distancia ASC
      LIMIT 50
    `;
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch {
    res.status(500).json({ erro: 'Erro ao buscar vagas próximas.' });
  }
});

// Middleware para autenticação JWT (pronto para uso futuro)
function autenticarJWT(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ erro: 'Token não fornecido.' });
  }
  const token = authHeader.split(' ')[1];
  jwt.verify(token, process.env.JWT_SECRET || 'segredo', (err, usuario) => {
    if (err) {
      return res.status(403).json({ erro: 'Token inválido.' });
    }
    req.usuario = usuario;
    next();
  });
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

