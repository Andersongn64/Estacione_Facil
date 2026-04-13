# Estacione Fácil

## Descrição do Projeto

Estacione Fácil é um sistema de gerenciamento de estacionamentos que permite aos usuários encontrar vagas de estacionamento próximas, fazer reservas e gerenciar suas contas. O projeto inclui um backend em Node.js com Express, um frontend web em HTML/CSS/JavaScript, e uma aplicação móvel em React Native.

## Tecnologias Utilizadas

### Backend
- **Node.js**: Ambiente de execução JavaScript no servidor.
- **Express.js**: Framework web para Node.js.
- **MySQL2**: Driver para conexão com banco de dados MySQL.
- **bcrypt**: Biblioteca para hash de senhas.
- **jsonwebtoken (JWT)**: Para autenticação baseada em tokens.
- **nodemailer**: Para envio de e-mails.
- **cors**: Middleware para permitir requisições cross-origin.
- **dotenv**: Para gerenciamento de variáveis de ambiente.
- **node-fetch**: Para fazer requisições HTTP.

### Banco de Dados
- **MySQL**: Sistema de gerenciamento de banco de dados relacional.

### Frontend Web
- **HTML5**: Estrutura das páginas.
- **CSS3**: Estilização das páginas.
- **JavaScript (Vanilla)**: Lógica do lado cliente.
- **Leaflet**: Biblioteca para mapas interativos.
- **Font Awesome**: Ícones.
- **Google Fonts**: Fontes personalizadas.

### Aplicação Móvel
- **React Native**: Framework para desenvolvimento de apps móveis.
- **Expo**: Plataforma para desenvolvimento React Native.
- **react-native-maps**: Componente para mapas.
- **expo-location**: Para acesso à localização do dispositivo.

## Diagrama de Arquitetura

```mermaid
graph TD
    A[Frontend Web] -->|HTTP/HTTPS| B[Backend API]
    C[Aplicação Móvel] -->|HTTP/HTTPS| B
    B --> D[(Banco de Dados MySQL)]
    B --> E[Serviços Externos<br/>(ex: Mercado Pago)]
```

O frontend web e a aplicação móvel se comunicam com o backend via API REST. O backend gerencia a autenticação, lógica de negócio e acesso ao banco de dados MySQL.

## Documentação da API

### Endpoints Principais

#### Cadastro de Usuário
- **POST** `/api/usuarios`
- **Corpo da Requisição:**
  ```json
  {
    "nome": "Nome Completo",
    "usuario": "nome_usuario",
    "email": "email@example.com",
    "senha": "senha_segura"
  }
  ```
- **Resposta de Sucesso:**
  ```json
  {
    "sucesso": true,
    "id": 1,
    "mensagem": "Usuário cadastrado com sucesso."
  }
  ```

#### Login
- **POST** `/api/login`
- **Corpo da Requisição:**
  ```json
  {
    "email": "email@example.com",
    "senha": "senha"
  }
  ```
- **Resposta de Sucesso:**
  ```json
  {
    "sucesso": true,
    "usuario": {...},
    "token": "jwt_token"
  }
  ```

#### Buscar Vagas Próximas
- **GET** `/api/vagas-proximas?lat=latitude&lng=longitude&raio=1000&tipo=shopping&preco_min=0&preco_max=10&vagas_min=1`
- **Parâmetros de Query:**
  - `lat`, `lng`: Latitude e longitude obrigatórias
  - `raio`: Raio em metros (padrão: 1000)
  - `tipo`: Tipo de estacionamento (shopping, rua, outro)
  - `preco_min`, `preco_max`: Faixa de preço
  - `vagas_min`: Mínimo de vagas livres
- **Resposta:**
  ```json
  [
    {
      "id": 1,
      "nome": "Estacionamento Central",
      "endereco": "Rua Exemplo, 123",
      "tipo": "shopping",
      "latitude": -23.5505,
      "longitude": -46.6333,
      "preco": 5.00,
      "capacidade_total": 100,
      "vagas_livres": 50,
      "distancia": 150.5
    }
  ]
  ```

Para testar a API, use ferramentas como Postman ou Insomnia.

## Instalação e Configuração

### Pré-requisitos
- Node.js (versão 14 ou superior)
- MySQL Server
- npm ou yarn
- Para a aplicação móvel: Expo CLI

### Backend
1. Navegue até a pasta `backend`:
   ```
   cd backend
   ```

2. Instale as dependências:
   ```
   npm install
   ```

3. Configure o banco de dados MySQL:
   - Crie um banco de dados chamado `estacione_facil`.
   - Execute o script `init.sql` para criar as tabelas:
     ```
     mysql -u seu_usuario -p < init.sql
     ```

4. Configure as variáveis de ambiente:
   - Copie o arquivo `.env.example` para `credenciais.env`:
     ```
     cp .env.example credenciais.env
     ```
   - Edite o arquivo `credenciais.env` com suas credenciais do MySQL e outras configurações necessárias.
   - **Importante:** O arquivo `credenciais.env` está incluído no `.gitignore` para evitar o upload de senhas para repositórios públicos.

5. Inicie o servidor:
   ```
   npm start
   ```
   Ou para desenvolvimento com nodemon:
   ```
   npx nodemon Server.js
   ```

O servidor estará rodando em `http://localhost:3000`.

### Frontend Web
O frontend web é servido pelo backend Express. Após iniciar o backend, acesse `http://localhost:3000` no navegador.

### Aplicação Móvel
1. Instale o Expo CLI globalmente:
   ```
   npm install -g @expo/cli
   ```

2. Navegue até a pasta `REACT`:
   ```
   cd REACT
   ```

3. Instale as dependências:
   ```
   npm install
   ```

4. Inicie o projeto Expo:
   ```
   expo start
   ```

5. Use o app Expo Go no seu dispositivo móvel para escanear o QR code e testar a aplicação.

## Como Usar

### Web
1. Acesse `http://localhost:3000` no navegador.
2. Cadastre-se ou faça login.
3. No dashboard, use os filtros para buscar vagas de estacionamento próximas.
4. Visualize as vagas no mapa interativo.

### Móvel
1. Abra o app no seu dispositivo via Expo.
2. Permita o acesso à localização.
3. Use os filtros para encontrar vagas próximas.
4. Toque nos marcadores no mapa para ver detalhes das vagas.

## Funcionalidades

- Cadastro e login de usuários
- Busca de vagas de estacionamento por localização, tipo, preço, etc.
- Visualização em mapa (web e móvel)
- Sistema de reservas (backend preparado, mas não implementado no frontend)
- Autenticação JWT
- Envio de e-mails (configurável)

## Contribuição

Para contribuir com o projeto:
1. Faça um fork do repositório.
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`).
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`).
4. Push para a branch (`git push origin feature/nova-feature`).
5. Abra um Pull Request.

## Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.</content>
<filePath">c:\Users\anogueira\Downloads\Projetos\Estacione facil\README.md