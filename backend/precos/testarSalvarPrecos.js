require('dotenv').config({
    path: require('path').join(__dirname, '..', '.env'),
    quiet: true
});


const db = require('../db');
const salvarPrecos = require('./salvarPrecos');


const quadrinhoId = 1;
const lojaTeste = 'TESTE_AUTOMATIZADO';
const urlTeste = 'https://example.com/teste';

async function testar() {
    let erroTeste = null;

    try {
        const [quadrinhos] = await db.query(
            'SELECT id, titulo FROM quadrinhos_monitorados WHERE id = ?',
            [quadrinhoId]
        );

        if (quadrinhos.length === 0) {
            throw new Error(`Quadrinho com ID ${quadrinhoId} não encontrado.`);
        }

        console.log('Quadrinho:', quadrinhos[0].titulo);

        // Remove possíveis registros de uma execução anterior.
        await db.query(
            'DELETE FROM promocoes_quadrinhos WHERE quadrinho_id = ? AND loja = ?',
            [quadrinhoId, lojaTeste]
        );

        await db.query(
            'DELETE FROM precos_quadrinhos WHERE quadrinho_id = ? AND loja = ?',
            [quadrinhoId, lojaTeste]
        );

        console.log('\n1. Testando preço inicial de R$ 100,00...');

        await salvarPrecos(quadrinhoId, [{
            loja: lojaTeste,
            preco: 100,
            url: urlTeste
        }]);

        console.log('\n2. Testando redução para R$ 80,00...');

        const resultado = await salvarPrecos(quadrinhoId, [{
            loja: lojaTeste,
            preco: 80,
            url: urlTeste
        }]);

        console.log('Resultado:', resultado);

        const promocao = resultado[0]?.promocao;

        if (promocao?.promocao && promocao.descontoPercentual === 20) {
            console.log('\n✅ TESTE APROVADO: desconto de 20% detectado!');
        } else {
            throw new Error('O desconto de 20% não foi detectado.');
        }
    } catch (erro) {
        erroTeste = erro;
        console.error('\n❌ Erro no teste:', erro.message);
    } finally {
        try {
            await db.query(
                'DELETE FROM promocoes_quadrinhos WHERE quadrinho_id = ? AND loja = ?',
                [quadrinhoId, lojaTeste]
            );

            await db.query(
                'DELETE FROM precos_quadrinhos WHERE quadrinho_id = ? AND loja = ?',
                [quadrinhoId, lojaTeste]
            );

            console.log('\n🧹 Registros de teste removidos.');
        } catch (erroLimpeza) {
            console.error('⚠️ Falha na limpeza:', erroLimpeza.message);
            erroTeste = erroLimpeza;
        }

        await db.end();
        process.exitCode = erroTeste ? 1 : 0;
    }
}

testar();
