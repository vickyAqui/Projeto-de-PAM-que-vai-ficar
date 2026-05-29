# Projeto Front + Back (Axios)

Este projeto está pronto para rodar com 2 comandos (um para o server e outro para o front).

## 1) Subir o backend

Pasta:

- node/exemplo_get

Comandos:

```bash
npm install
npm start
```

Servidor disponível em:

- http://localhost:3000
- Health check: http://localhost:3000/health

### Endpoints principais

- GET /users
- GET /users/:id
- GET /tasks
- GET /users/:id/tasks
- GET /devs

### Observações de banco

- Se o MySQL estiver ativo, o backend conecta normalmente para /clients e /inserir.
- Se o MySQL não estiver ativo, o backend continua funcionando com fallback em memória.

Config opcional em:

- node/exemplo_get/.env.example

## 2) Subir o front (Expo)

Pasta:

- react_native

Comandos:

```bash
npm install
npm start
```

No terminal do Expo:

- pressione `a` para abrir Android Emulator
- ou escaneie o QR Code com Expo Go

## URL da API no app

A URL base está em react_native/App.js e foi configurada assim:

- Android Emulator: 10.0.2.2
- Outros ambientes: localhost

Se usar celular físico, ajuste para o IP da sua máquina na rede local.
