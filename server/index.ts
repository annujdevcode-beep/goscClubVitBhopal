import app from './app';

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`[GSoC Innovators Club API Server] Running on http://localhost:${PORT}`);
});
