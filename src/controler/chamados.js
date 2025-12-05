import Chamado from "../models/chamados.js";
import Usuario from "../models/usuarios.js";
import { Sequelize } from "sequelize";

const criarChamado = async (req, res) => {
  const { titulo, descricao, categoria, prioridade, status } = req.body;

  if (!titulo || !descricao) {
    return res.status(400).json({ mensagem: "Título e descrição são obrigatórios" });
  }

  try {
    const novoChamado = await Chamado.create({
      titulo,
      descricao,
      categoria,
      prioridade,
      status,
      usuarioId: req.id, 
    });

    return res.status(201).json(novoChamado);
  } catch (error) {
    console.error("Erro ao criar chamado:", error);
    return res
      .status(500)
      .json({ mensagem: "Erro ao criar chamado", erro: error.message });
  }
};


const chamadosLogin = async (req, res) => {
  try {
    const chamados = await Chamado.findAll({
      where: { usuarioId: req.id }
    });

    return res.status(200).json(chamados);
  } catch (error) {
    console.error("Erro ao buscar chamados:", error);
    return res.status(500).json({ mensagem: "Erro ao buscar chamados", erro: error.message });
  }
};

const listarChamados = async (req, res) => {
  try {
    const chamados = await Chamado.findAll({
      attributes: {
        include: [
          [
            Sequelize.literal(`(SELECT nome FROM usuarios WHERE usuarios.id = chamados."usuarioId")`),
            'nome_usuario'
          ],
          [
            Sequelize.literal(`(SELECT email FROM usuarios WHERE usuarios.id = chamados."usuarioId")`),
            'email_usuario'
          ]
        ]
      },
      order: [['criado_em', 'DESC']]
    });

    return res.status(200).json(chamados);
  } catch (error) {
    console.error("Erro ao listar chamados:", error);
    return res.status(500).json({ mensagem: "Erro ao listar chamados", erro: error.message });
  }
};
const atualizarChamados = async (req, res) => {
  const { id } = req.params;
  const { titulo, descricao, categoria, prioridade, status } = req.body;

  try {
    const chamado = await Chamado.findByPk(id);

    if (!chamado) {
      return res.status(404).json({ mensagem: "Chamado não encontrado" });
    }

    chamado.titulo = titulo || chamado.titulo;
    chamado.descricao = descricao || chamado.descricao;
    chamado.categoria = categoria || chamado.categoria;
    chamado.prioridade = prioridade || chamado.prioridade;
    chamado.status = status || chamado.status;

    await chamado.save();

    return res.status(200).json(chamado);
  } catch (error) {
    console.error("Erro ao atualizar chamado:", error);
    return res.status(500).json({ mensagem: "Erro ao atualizar chamado", erro: error.message });
  }
};
const deletarChamado = async (req, res) => {
  const { id } = req.params;

  try {
    const chamado = await Chamado.findByPk(id);

    if (!chamado) {
      return res.status(404).json({ mensagem: "Chamado não encontrado" });
    }

    await chamado.destroy();

    return res.status(200).json({ mensagem: "Chamado deletado com sucesso" });
  } catch (error) {
    console.error("Erro ao deletar chamado:", error);
    return res.status(500).json({ mensagem: "Erro ao deletar chamado", erro: error.message });
  }
};




export { criarChamado, chamadosLogin, listarChamados, atualizarChamados, deletarChamado };
