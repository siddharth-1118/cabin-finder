import app from './app.js';

const PORT = Number(process.env.API_PORT || 3005);

app.listen(PORT, () => {
  console.log(`SRM Faculty Finder API listening on http://localhost:${PORT}`);
});
