
const cron = require('node-cron');
const monitorarQuadrinhos = require('./monitorarQuadrinhos');

let executando = false;
let iniciado = false;

async function executarMonitoramento() {
    if (executando) {
        console.log(
            'O monitoramento anterior ainda está em execução.'
        );
        return;
    }

    executando = true;

    try {
        console.log('Iniciando tarefa agendada...');

        const resultados = await monitorarQuadrinhos();

        console.log(
            'Resultado do monitoramento:',
            resultados
        );
    } catch (erro) {
        console.error(
            'Erro no monitoramento agendado:',
            erro.message
        );
    } finally {
        executando = false;
    }
}

function iniciarAgendador() {
    if (iniciado) {
        console.log('O agendador já está iniciado.');
        return;
    }

    iniciado = true;

    cron.schedule('0 */6 * * *', executarMonitoramento);

    console.log(
        'Agendador iniciado. Intervalo: 6 horas.'
    );

    // Executa uma vez ao iniciar.
    executarMonitoramento();
}

module.exports = {
    iniciarAgendador,
    executarMonitoramento
};
