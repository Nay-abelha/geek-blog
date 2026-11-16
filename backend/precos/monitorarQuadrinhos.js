
const db = require('../db');
const buscarPrecos = require('./buscarPrecos');

async function monitorarQuadrinhos() {
    console.log('Iniciando monitoramento de quadrinhos...');

    const [quadrinhos] = await db.query(`
        SELECT id, titulo, editora, isbn
        FROM quadrinhos_monitorados
        WHERE ativo = TRUE
    `);

    if (quadrinhos.length === 0) {
        console.log('Nenhum quadrinho ativo para monitorar.');
        return [];
    }

    const resultados = [];

    for (const quadrinho of quadrinhos) {
        console.log(`Monitorando: ${quadrinho.titulo}`);

        try {
            const resultado = await buscarPrecos(quadrinho);

            resultados.push({
                id: quadrinho.id,
                titulo: quadrinho.titulo,
                precosEncontrados: resultado.precos.length
            });
        } catch (erro) {
            console.error(
                `Erro ao monitorar ${quadrinho.titulo}:`,
                erro.message
            );

            resultados.push({
                id: quadrinho.id,
                titulo: quadrinho.titulo,
                erro: erro.message
            });
        }
    }

    console.log('Monitoramento finalizado.');

    return resultados;
}

module.exports = monitorarQuadrinhos;
