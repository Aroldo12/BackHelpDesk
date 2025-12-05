import express from 'express';
import {cadastrarUsuario, login} from '../controler/usuarios.js';


const rotas = express.Router();

rotas.post('/cadastrar', cadastrarUsuario);
rotas.post('/login', login);

export default rotas;
