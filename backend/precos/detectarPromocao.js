
function detectarPromocao(precoAnterior, precoAtual) {
    const anterior = Number(precoAnterior);
    const atual = Number(precoAtual);

    if (
        !Number.isFinite(anterior) ||
        !Number.isFinite(atual) ||
        anterior <= 0 ||
        atual <= 0
    ) {
        throw new Error("Os preços devem ser números positivos.");
    }

    const descontoPercentual =
        ((anterior - atual) / anterior) * 100;

    return {
        precoAnterior: anterior,
        precoAtual: atual,
        descontoPercentual: Number(
            Math.max(0, descontoPercentual).toFixed(2)
        ),
        promocao: atual < anterior
    };
}

module.exports = detectarPromocao;
