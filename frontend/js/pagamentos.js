/**
 * Tela de Pagamentos.
 *
 * O pagamento é realizado pelo fluxo de Vendas.
 * Esta tela serve apenas para consultar o histórico
 * de pagamentos registrados pelo pagamento-service.
 */
const Pagamentos = (() => {

  const tabela = () =>
    document.getElementById('tabela-pagamentos');

  async function carregar() {
    try {
      const pagamentos =
        await Api.listarPagamentos();

      desenhar(pagamentos);

    } catch (erro) {
      Ui.avisarErro(erro);

      Ui.linhaVazia(
        tabela(),
        6,
        'Não foi possível carregar os pagamentos.'
      );
    }
  }

  function desenhar(pagamentos) {

    if (!pagamentos.length) {
      Ui.linhaVazia(
        tabela(),
        6,
        'Nenhum pagamento registrado.'
      );

      return;
    }

    tabela()
      .querySelector('tbody')
      .innerHTML = pagamentos
        .map((pagamento) => `
          <tr>
            <td>${pagamento.id}</td>

            <td>${pagamento.vendaId}</td>

            <td>
              ${Ui.moeda(pagamento.valor)}
            </td>

            <td>
              ${Ui.texto(
                Ui.rotulo(
                  pagamento.formaPagamento
                )
              )}
            </td>

            <td>
              <span
                class="etiqueta ${
                  pagamento.status === 'APROVADO'
                    ? 'ok'
                    : 'erro'
                }"
              >
                ${Ui.texto(
                  Ui.rotulo(
                    pagamento.status
                  )
                )}
              </span>
            </td>

            <td>
              ${Ui.dataHora(
                pagamento.data
              )}
            </td>
          </tr>
        `)
        .join('');
  }

  function iniciar() {
    // Não há criação manual de pagamentos.
    // O pagamento é realizado pela tela de Vendas.
  }

  return {
    iniciar,
    carregar
  };

})();