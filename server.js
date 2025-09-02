// server.js
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Servir arquivos estáticos da pasta de build
app.use(express.static(path.join(__dirname, 'build')));

// Todas as rotas devem retornar o index.html para o React Router funcionar
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor React rodando na porta ${PORT}`);
    console.log(`Acesse: http://localhost:${PORT}`);
});