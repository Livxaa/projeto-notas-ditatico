# Projeto didático - Node.js com Express

Este projeto foi criado para fins de estudo.

## Objetivo

Criar uma API simples em JavaScript, usando Node.js e Express, com:

- uma rota raiz
- uma rota para listar um "df" interno com dia e nota
- uma rota para buscar os dados de um dia específico

## Estrutura

```bash
projeto-notas-didatico/
├── data/
│   └── notas.js
├── package.json
├── README.md
└── server.js
```

## Como instalar

```bash
npm install
```

## Como executar

```bash
npm start
```

O servidor ficará disponível em:

```bash
http://localhost:3000
```

## Rotas

### 1. Rota raiz

```bash
GET /
```

Retorna uma mensagem indicando que a API está funcionando.

### 2. Listar todas as notas

```bash
GET /notas
```

Retorna todos os registros do array interno.

### 3. Buscar nota por dia

```bash
GET /notas/2026-04-11
```

Retorna apenas o registro correspondente ao dia informado.

## Exemplo de resposta de `/notas`

```json
{
  "total": 4,
  "dados": [
    { "dia": "2026-04-10", "nota": 8.5 },
    { "dia": "2026-04-11", "nota": 7.0 },
    { "dia": "2026-04-12", "nota": 9.2 },
    { "dia": "2026-04-13", "nota": 6.8 }
  ]
}
```

## Observação didática

Neste projeto, o "df" foi representado por um array de objetos em memória.
Em projetos maiores, esses dados poderiam vir de:

- banco de dados
- arquivo JSON
- API externa
