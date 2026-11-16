
const buscarAmazon = require('./lojas/amazon');
const buscarPanini = require('./lojas/panini');
const salvarPrecos = require('./salvarPrecos');

async function buscarPrecos(quadrinho) {
    if (!quadrinho || !quadrinho.titulo || !quadrinho.id) {
        throw new Error(
            'Informe o ID e o título do quadrinho.'
        );
    }

    const resultados = await Promise.allSettled([
        buscarAmazon(quadrinho),
        buscarPanini(quadrinho)
    ]);

    const precosEncontrados = [];

    for (const resultado of resultados) {
        if (resultado.status === 'fulfilled') {
            const produtos = Array.isArray(resultado.value)
                ? resultado.value
                : resultado.value
                    ? [resultado.value]
                    : [];

            for (const produto of produtos) {
                if (
                    produto &&
                    Number.isFinite(Number(produto.preco)) &&
                    Number(produto.preco) > 0 &&
                    produto.loja &&
                    produto.url
                ) {
                    precosEncontrados.push({
                        ...produto,
                        preco: Number(produto.preco)
                    });
                }
            }
        } else {
            console.error(
                'Erro ao consultar uma loja:',
                resultado.reason?.message || resultado.reason
            );
        }
    }

    if (precosEncontrados.length > 0) {
        const historico = await salvarPrecos(
            quadrinho.id,
            precosEncontrados
        );

        console.log('Preços salvos no banco de dados.');
        return {
            precos: precosEncontrados,
            historico
        };
    }

    console.log(
        'Nenhum preço encontrado. Nada foi salvo no banco.'
    );

    return {
        precos: [],
        historico: []
    };
}

module.exports = buscarPrecos;
