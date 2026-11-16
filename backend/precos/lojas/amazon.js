
const NOME_LOJA = 'Amazon';

async function buscarAmazon(quadrinho) {
    if (!quadrinho || !quadrinho.titulo) {
        throw new Error(
            'Informe o título do quadrinho para consultar a Amazon.'
        );
    }

    // TODO:
    // 1. Configurar uma integração autorizada.
    // 2. Consultar os dados do produto.
    // 3. Validar o preço recebido.
    // 4. Retornar os dados no formato esperado pelo sistema.

    throw new Error(
        `${NOME_LOJA}: integração ainda não configurada. ` +
        'Nenhum preço foi consultado.'
    );
}

module.exports = buscarAmazon;
