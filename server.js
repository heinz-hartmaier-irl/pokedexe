const app = require('./app'); 
require('./websocketserver');

const port = 3000;

app.listen(port, () => {
  console.log(`HTTP server running at http://localhost:${port}`);
  console.log(`WebSocket available on ws://localhost:8181`);
});
