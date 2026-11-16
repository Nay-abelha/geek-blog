
async function buscarPanini(quadrinho) {
    if (!quadrinho || !quadrinho.titulo) {
        throw new Error("Informe o título do quadrinho.");
    }

    // Preparado para uma API ou integração autorizada.
    // Nenhum preço é inventado ou retornado como real.
    throw new Error(
        "Integração oficial da Panini ainda não configurada."
    );
}

module.exports = buscarPanini;
