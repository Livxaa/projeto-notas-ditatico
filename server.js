// Importa o framework Express.
const express = require("express");

// Importa os dados internos do arquivo notas.js.
const notas = require("./data/notas");

// Cria a aplicação Express.
const app = express();

// Define a porta do servidor.
const PORT = 3000;

// Middleware para permitir leitura de JSON no corpo das requisições.
// Neste exemplo ele não é obrigatório para GET, mas já é comum deixar preparado.
app.use(express.json());

// ------------------------------
// ROTA RAIZ
// ------------------------------
// Essa rota responde quando o usuário acessa: http://localhost:3000/
app.get("/", (req, res) => {
  res.status(200).json({
    mensagem: "API de notas funcionando com sucesso.",
    explicacao: "Use /notas para listar todos os dados ou /notas/:dia para buscar um dia específico.",
    rotas: {
      raiz: "/",
      listarNotas: "/notas",
      buscarPorDia: "/notas/:dia"
    }
  });
});

// ------------------------------
// ROTA PARA LISTAR TODOS OS DADOS
// ------------------------------
// Essa rota responde quando o usuário acessa: http://localhost:3000/notas
app.get("/notas", (req, res) => {
  res.status(200).json({
    total: notas.length,
    dados: notas
  });
});

// ------------------------------
// ROTA PARA BUSCAR UM DIA ESPECÍFICO
// ------------------------------
// Exemplo de acesso: http://localhost:3000/notas/2026-04-11
app.get("/notas/:dia", (req, res) => {
  // Captura o parâmetro enviado pela URL.
  const { dia } = req.params;

  // Procura dentro do array um item cujo campo "dia" seja igual ao valor recebido.
  const registro = notas.find((item) => item.dia === dia);

  // Se não encontrar, devolve erro 404.
  if (!registro) {
    return res.status(404).json({
      erro: "Nenhum registro encontrado para o dia informado.",
      diaPesquisado: dia
    });
  }

  // Se encontrar, devolve o objeto correspondente.
  res.status(200).json(registro);
});

// Inicia o servidor.
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
