const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'Ola! Esta app roda em Node.js ' + process.version,
    hostname: require('os').hostname(),
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, () => {
  console.log(`Servidor escutando na porta ${port}`);
});
