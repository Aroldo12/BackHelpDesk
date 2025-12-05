import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import database from './src/database/index.js';
import authRoutes from './src/rotas/authRoutes.js';
import chamadosRotes from './src/rotas/chamadosRoutes.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


app.use('/auth', authRoutes);
app.use('/chamados', chamadosRotes);


database.sync().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${process.env.PORT}`);
  });
});
