
const db = require('../db');
const detectarPromocao = require('./detectarPromocao');

async function salvarPrecos(quadrinhoId, precos) {
    if (
        !Number.isInteger(Number(quadrinhoId)) ||
        Number(quadrinhoId) <= 0
    ) {
        throw new Error('ID do quadrinho inválido.');
    }

    if (!Array.isArray(precos)) {
        throw new Error('A lista de preços deve ser um array.');
    }

    const id = Number(quadrinhoId);
    const resultados = [];

    for (const produto of precos) {
        const precoAtual = Number(produto.preco);

        if (
            !produto.loja ||
            !produto.url ||
            !Number.isFinite(precoAtual) ||
            precoAtual <= 0
        ) {
            throw new Error('Dados de preço inválidos.');
        }

        const [anteriores] = await db.query(
            `SELECT preco
             FROM precos_quadrinhos
             WHERE quadrinho_id = ? AND loja = ?
             ORDER BY data_consulta DESC, id DESC
             LIMIT 1`,
            [id, produto.loja]
        );

        const precoAnterior = anteriores.length > 0
            ? Number(anteriores[0].preco)
            : null;

        await db.query(
            `INSERT INTO precos_quadrinhos
                (quadrinho_id, loja, preco, url)
             VALUES (?, ?, ?, ?)`,
            [id, produto.loja, precoAtual, produto.url]
        );

        let promocao = null;

        if (
            precoAnterior !== null &&
            precoAtual < precoAnterior
        ) {
            const dadosPromocao = detectarPromocao(
                precoAnterior,
                precoAtual
            );

            await db.query(
                `INSERT INTO promocoes_quadrinhos
                    (quadrinho_id, loja, preco_anterior,
                     preco_atual, desconto_percentual, url)
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    id,
                    produto.loja,
                    precoAnterior,
                    precoAtual,
                    dadosPromocao.descontoPercentual,
                    produto.url
                ]
            );

            promocao = dadosPromocao;
        }

        resultados.push({
            loja: produto.loja,
            precoAnterior,
            precoAtual,
            promocao
        });
    }

    return resultados;
}

module.exports = salvarPrecos;
