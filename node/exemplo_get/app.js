const express = require('express');

const cors = require('cors');

require('dotenv').config();

const mysql = require('mysql2'); // Ou 'mysql' se usar o pacote legado

const app = express();

app.use(express.json()); // Para processar dados JSON

app.use(cors());

const clientsMock = [
    { idCliente: 1, nomeCliente: 'joao', cpfCliente: '111' },
    { idCliente: 2, nomeCliente: 'ana', cpfCliente: '222' },
    { idCliente: 3, nomeCliente: 'maria', cpfCliente: '333' }
];

let db = null;
let dbConnected = false;

// Configuração da conexão com o banco de dados
try {
    db = mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '1234',
        database: process.env.DB_NAME || 'bdTeste'
    });

    db.connect((err) => {
        if (err) {
            console.warn('MySQL indisponivel. Usando dados em memoria para /clients e /inserir.');
            dbConnected = false;
            return;
        }
        dbConnected = true;
        console.log('Conectado ao MySQL!');
    });
} catch (err) {
    console.warn('Falha ao inicializar conexao MySQL. Usando fallback em memoria.');
    dbConnected = false;
}

// Exemplo de rota GET para listar os clientes
app.get('/clients', (req, res) => {
    if (!dbConnected) {
        return res.json(clientsMock);
    }

    const query = 'SELECT * FROM tbCliente';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Erro ao buscar usuários:', err);
            return res.status(500).send('Erro interno do servidor');
        }
        res.json(results);
    });
});

app.post('/inserir', (req, res) => {
    const { nomeCliente, cpfCliente } = req.body;

    // Validação básica
    if (!nomeCliente || !cpfCliente) {
        return res.status(400).json({ message: 'Nome e CPF são obrigatórios!' });
    }

    if (!dbConnected) {
        const nextId = clientsMock.length ? clientsMock[clientsMock.length - 1].idCliente + 1 : 1;
        const newClient = { idCliente: nextId, nomeCliente, cpfCliente };
        clientsMock.push(newClient);
        return res.status(201).json({ message: 'Cliente criado com sucesso!', id: nextId, source: 'memory' });
    }

    const query = 'INSERT INTO tbCliente (nomeCliente, cpfCliente) VALUES (?, ?)';
    
    db.query(query, [nomeCliente, cpfCliente], (err, results) => {
        if (err) {
            console.error('Erro ao inserir cliente:', err.message);
            return res.status(500).send('Erro interno do servidor');
        }
        res.status(201).json({ message: 'Cliente criado com sucesso!', id: results.insertId });
    });
});

// Dados mockados para as telas de Axios (evita dependencias extras no banco)
const users = [
    { id: 1, nome: 'Victoria Peixoto', email: 'victoria.peixoto@email.com' },
    { id: 2, nome: 'Rodolfo Farinha', email: 'rodolfo.farinha@email.com' },
    { id: 3, nome: 'Guilherme Enrique', email: 'guilherme.enrique@email.com' },
    { id: 4, nome: 'Carlos', email: 'carlos.lima@email.com' }
];

const tasks = [
    { id: 1, userId: 1, titulo: 'Criar layout da home', concluida: true },
    { id: 2, userId: 1, titulo: 'Ajustar validacao de formulario', concluida: false },
    { id: 3, userId: 2, titulo: 'Implementar login', concluida: true },
    { id: 4, userId: 3, titulo: 'Configurar ambiente de testes', concluida: false },
    { id: 5, userId: 4, titulo: 'Publicar versao beta', concluida: false }
];

const devs = [
    { id: 1, nome: 'Victoria Peixoto', stack: 'React Native', senioridade: 'Pleno' },
    { id: 2, nome: 'Rodolfo Farinha', stack: 'Node.js', senioridade: 'Senior' },
    { id: 3, nome: 'Guilherme Enrique', stack: 'Testes Automatizados', senioridade: 'Pleno' }
];

app.get('/users', (req, res) => {
    res.json(users);
});

app.get('/users/:id', (req, res) => {
    const userId = Number(req.params.id);
    const user = users.find((item) => item.id === userId);

    if (!user) {
        return res.status(404).json({ message: 'Usuario nao encontrado.' });
    }

    res.json(user);
});

app.get('/tasks', (req, res) => {
    res.json(tasks);
});

app.get('/users/:id/tasks', (req, res) => {
    const userId = Number(req.params.id);
    const user = users.find((item) => item.id === userId);

    if (!user) {
        return res.status(404).json({ message: 'Usuario nao encontrado.' });
    }

    const userTasks = tasks.filter((task) => task.userId === userId);
    res.json(userTasks);
});

app.get('/devs', (req, res) => {
    res.json(devs);
});

app.get('/health', (req, res) => {
    res.json({
        ok: true,
        dbConnected,
        timestamp: new Date().toISOString()
    });
});

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});