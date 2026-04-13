// Este arquivo simula um pequeno "dataframe" interno.
// Em vez de usar banco de dados, os dados ficam guardados em memória.
// Cada objeto representa um registro com dia e nota.

const notas = [
  { dia: "2026-04-10", nota: 8.5 },
  { dia: "2026-04-11", nota: 7.0 },
  { dia: "2026-04-12", nota: 9.2 },
  { dia: "2026-04-13", nota: 6.8 }
];

// Exportamos a variável para que ela possa ser usada em outros arquivos.
module.exports = notas;
