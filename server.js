// Sert le prototype HTML en HTTPS via Railway, pour que Chrome autorise le micro
// (SpeechRecognition exige un contexte sécurisé — file:// ne suffit pas).

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (req, res) => res.json({ status: 'healthy' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Démo traducteur en écoute sur le port ${PORT}`);
});
