const model = require('../models/animais.model');

exports.criar = async (req, res, next) => {
    try {
        const { nome_pet, tipo_pet, nome_dono, tel_contato } = req.body;
        console.log(req.body, "req.body");
        console.log({ nome_pet, tipo_pet, nome_dono, tel_contato }, "nome_pet, tipo_pet, nome_dono, tel_contato");
        const id = await model.criar({ nome_pet, tipo_pet, nome_dono, tel_contato});
        res.status(201).json({ id, nome_pet, tipo_pet, nome_dono, tel_contato});
    } catch (err) {
        next(err);
    }
};

exports.listar = async (req, res, next) => {
    try {
        const animais = await model.buscarTodos();
        res.json(animais);
    } catch (err) {
        next(err);
    }
};

exports.atualizar = async (req, res, next) => {
    try{
        const {nome_pet, tipo_pet, nome_dono, tel_contato} = req.body;
        await model.atualizar(req.params.id, {nome_pet, tipo_pet, nome_dono, tel_contato});
        res.json({mensagem: 'Animal Atualizado'});
        console.log('Animal Atualizado')
    } catch (err) {
      next(err);
    }
};

exports.deletar = async (req, res, next) => {
    try{
      await model.deletar(req.params.id);
      res.json({mensagem: 'Animal Removido'});
    } catch (err) {
      next (err);
    }
};
