import jwt from 'jsonwebtoken';

const segredoJwt = process.env.SECRET;


const validarToken = (req, res, next) => {
    try {
      const authHeader = req.headers['authorization'];
  
      if (!authHeader) {
        return res.status(401).json({ mensagem: 'Acesso negado: token não fornecido' });
      }
  
      const token = authHeader.split(' ')[1];
      if (!token) {
        return res.status(401).json({ mensagem: 'Acesso negado: token inválido' });
      }
  
      const conteudoDoToken = jwt.verify(token, segredoJwt);
      console.log("Conteúdo do token:", conteudoDoToken); 
  
      req.id = conteudoDoToken.id;
      req.perfil = conteudoDoToken.perfil;
  
      next();
    } catch (erro) {
      console.error("Erro ao validar token:", erro);
      return res.status(401).json({ mensagem: 'Acesso negado: token inválido ou expirado' });
    }
  };

 const verificarAdmin = (req, res, next) => {
    if (req.perfil !== 'moderador') {
        return res.status(403).send({ mensagem: 'Acesso permitido somente para administradores' });
    }

    next();
};

export {validarToken, verificarAdmin};