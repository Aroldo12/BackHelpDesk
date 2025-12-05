import jwt from "jsonwebtoken";
import Usuarios from "../models/usuarios.js"

const cadastrarUsuario = async (req, res) => {
    const { nome, email, senha, perfil} = req.body;

        const usuarioExistente = await Usuarios.findOne({ where: {email} })
        if (usuarioExistente) {
            return res.status(400).json({ mensagem: 'Usuario existente'})
        }
        const novo = await Usuarios.create({
            nome,
            email,
            senha,
            perfil
        })
        res.status(201).json(novo)
    }
    const login = async (req, res) => {
        const { email, senha } = req.body;

        const usuario = await Usuarios.findOne({ where: { email }})
        if (!usuario) {
            return res.status(400).json({ mensagem: 'Usuario nao encontrado'})
        }
        if (usuario.senha !== senha) {
            return res.status(400).json({ mensagem: 'Senha invalida'})
        }
        const token = jwt.sign(
            { id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil },
            process.env.SECRET,
            { expiresIn: '1h' }
        )
        res.json({ token })
        console.log(token)
    }

    export { cadastrarUsuario, login }

