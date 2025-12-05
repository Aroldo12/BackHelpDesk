import express from 'express';
import {criarChamado,chamadosLogin, listarChamados, atualizarChamados, deletarChamado} from '../controler/chamados.js';
import {validarToken, verificarAdmin} from '../autentificacao/autentificacao.js';

const rotas = express.Router();

rotas.post('/criar', validarToken, criarChamado )
rotas.get('/meus-chamados', validarToken, chamadosLogin )
rotas.get('/todos-chamados', validarToken, verificarAdmin, listarChamados )
rotas.put('/atualizar/:id', validarToken, verificarAdmin, atualizarChamados )
rotas.delete('/deletar/:id', validarToken, verificarAdmin, deletarChamado )

export default rotas;

