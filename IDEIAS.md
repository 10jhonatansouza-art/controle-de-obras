# Sistema de controle de materiais e ferramentas

## Ideia do sistema

Centralizar o controle dos materiais e das ferramentas da empresa, mostrando o que existe, onde está e como foi movimentado entre o depósito central, as obras e as pessoas responsáveis.

O sistema deve ajudar a evitar perdas, compras desnecessárias e falta de itens durante o trabalho, mantendo um histórico confiável das entradas, saídas, transferências, consumos e devoluções.

O uso deve ser simples e intuitivo para que as equipes consigam registrar e consultar informações sem treinamento complicado.

## Objetivos

- Consultar o saldo de cada item por local (depósito ou obra).
- Saber quem retirou, recebeu ou está responsável por uma ferramenta.
- Registrar transferências entre o depósito e as obras, e entre obras.
- Diferenciar materiais consumíveis de ferramentas reutilizáveis.
- Identificar itens com estoque baixo, atrasados para devolução ou em falta.
- Manter histórico das movimentações para conferência e prestação de contas.

## Princípios de simplicidade

- Priorizar as tarefas mais comuns: consultar um item, registrar entrada ou consumo, transferir para uma obra e devolver uma ferramenta.
- Usar telas objetivas, com nomes e instruções fáceis de entender, evitando termos técnicos.
- Pedir apenas os dados necessários para concluir cada tarefa; detalhes como documentos e observações podem ser opcionais.
- Mostrar primeiro o que exige atenção, como estoque baixo, transferências pendentes e locações perto do vencimento.
- Dar confirmação clara após cada ação e permitir localizar rapidamente o histórico relacionado.
- Manter os fluxos curtos e adequados ao uso no celular, especialmente para registros feitos diretamente nas obras.

## Conceitos principais

- **Item:** material ou ferramenta controlado pelo sistema.
- **Material:** item consumido ou incorporado ao serviço, como cimento, cabos e conexões.
- **Ferramenta:** item reutilizável, como furadeira, escada e betoneira.
- **Ferramenta alugada:** equipamento de terceiros que está temporariamente em uma obra e precisa ser acompanhado até a devolução.
- **Local:** depósito, obra ou outro local de armazenamento.
- **Obra:** projeto com endereço, período e responsáveis.
- **Movimentação:** registro de entrada, saída, transferência, consumo, devolução ou ajuste de estoque.
- **Responsável:** pessoa que entrega, recebe ou fica responsável por um item.
- **Locação:** registro de equipamentos alugados, obra, locadora, período e situação da devolução.

## Fluxos principais

### Entrada de itens

Registrar materiais recebidos ou ferramentas próprias, informando item, quantidade, data, local de destino e responsável pelo registro.

### Envio para uma obra

Criar uma transferência com origem, destino, itens, quantidades e responsável pela separação. A obra confirma o recebimento; até a confirmação, a transferência fica pendente. Assim, o sistema diferencia o que saiu do depósito do que já foi recebido na obra.

### Consumo de materiais

Registrar o uso de materiais na obra, com item, quantidade, data e, se necessário, serviço ou observação. O consumo reduz o saldo disponível da obra.

### Empréstimo e devolução de ferramentas

Registrar a entrega de uma ferramenta a uma pessoa ou equipe, vinculada à obra e com data prevista de devolução. Na devolução, registrar a condição do item. Ferramentas danificadas, perdidas ou em manutenção devem ter uma ocorrência associada.

### Controle de ferramentas alugadas

Registrar cada locação com locadora, obra, equipamento, quantidade, data de início e previsão de devolução. Destacar as locações ativas, próximas do vencimento e atrasadas. Na devolução, registrar a data efetiva e encerrar a locação. Nesta primeira versão, o controle é operacional: não inclui valores, pagamentos ou cobrança.

### Ajuste e conferência

Permitir inventário físico por local e registrar diferenças entre a contagem e o saldo do sistema, sempre com motivo e responsável. Ajustes não devem apagar o histórico anterior.

## Escopo sugerido para o MVP

1. Cadastro de itens, com descrição, categoria, unidade de medida e tipo (material, ferramenta própria ou ferramenta alugada).
2. Cadastro de obras, depósitos e pessoas responsáveis.
3. Entradas de estoque.
4. Transferências entre locais, com confirmação de recebimento.
5. Registro de consumo de materiais.
6. Controle de retirada e devolução de ferramentas.
7. Cadastro e acompanhamento de locações de ferramentas por obra, com locadora, período e devolução.
8. Consulta de saldo por item e por local.
9. Histórico de movimentações e identificação de quem realizou cada ação.
10. Alertas básicos de estoque mínimo, devoluções em atraso e locações próximas do vencimento.
11. Perfis simples de acesso, por exemplo administrador, almoxarife e responsável de obra.

**Fora do escopo inicial:** módulo financeiro, orçamento, custos por obra, valores de locação e controle de pagamentos. O foco é saber quais itens estão em cada obra, registrar movimentações e acompanhar prazos de devolução.

## Consultas e telas importantes

- **Visão geral:** itens em falta, estoque baixo, transferências pendentes, ferramentas próprias atrasadas e ferramentas alugadas próximas do vencimento ou com devolução atrasada.
- **Estoque por local:** saldo disponível na empresa, em cada obra e em cada depósito.
- **Detalhe do item:** dados do item, saldo por local e histórico completo.
- **Obras:** materiais disponíveis, ferramentas sob responsabilidade da equipe, locações ativas e movimentações recentes.
- **Transferências:** itens enviados, origem, destino, status e confirmação de recebimento.
- **Ferramentas:** localização atual, responsável, prazo de devolução e condição.
- **Ferramentas alugadas:** equipamentos por obra e locadora, período, vencimentos e status de devolução.

## Regras importantes

- A interface deve manter o caminho principal de cada tarefa curto; informações avançadas não devem atrapalhar os registros do dia a dia.
- Campos opcionais devem ser identificados como opcionais, e mensagens de erro devem explicar como corrigir o problema.
- Toda movimentação deve guardar data, usuário responsável, origem, destino, item, quantidade e motivo quando aplicável.
- O saldo deve ser calculado a partir das movimentações; não se deve alterar o histórico para corrigir um erro.
- Transferências pendentes não devem aparecer como recebidas no destino.
- O sistema deve impedir saídas acima do saldo disponível, salvo se houver uma regra autorizada e auditável.
- Materiais são baixados por consumo; ferramentas continuam no estoque até serem transferidas, devolvidas, baixadas por perda ou enviadas para manutenção.
- Ferramentas próprias e alugadas devem ser identificáveis separadamente. Uma locação ativa precisa estar vinculada a uma obra e ter previsão de devolução, sem perder o histórico após a devolução.
- Exclusões de itens com movimentações devem ser evitadas; nesses casos, inativar o cadastro preservando o histórico.

## Possíveis evoluções

- Leitura de código de barras ou QR code para identificar itens.
- Uso em celular para registrar movimentações diretamente na obra.
- Solicitação de materiais pela equipe da obra e aprovação pelo almoxarifado.
- Integração com compras, fornecedores, notas fiscais e financeiro, se necessária no futuro.
- Relatórios de consumo por obra, período, categoria ou serviço.
- Controle futuro dos valores e pagamentos de locações, caso a empresa queira acrescentar o módulo financeiro.
- Controle de manutenção preventiva e histórico de reparos de ferramentas.
- Funcionamento com conexão instável, sincronizando registros quando a internet voltar.

## Decisões a validar

- O sistema será usado em navegador, celular ou ambos?
- Haverá um depósito central, depósitos por obra ou os dois?
- Quem pode solicitar, aprovar, separar e confirmar recebimentos?
- O controle de ferramentas precisa identificar cada unidade individualmente (por exemplo, cada furadeira) ou basta controlar quantidades?
- As ferramentas alugadas serão controladas individualmente, por número de série/patrimônio da locadora, ou apenas por tipo e quantidade?
- É necessário operar sem internet em alguma obra?

## Estado atual do protótipo

- Cadastro de obras e materiais, com consulta de saldo por obra.
- Registro de entradas e consumo, sem permitir saldo negativo.
- Cadastro de ferramentas próprias por unidade, com código interno, número de série opcional, localização, responsável e condição.
- Atualização de ferramentas próprias com registro de transferência, mudança de responsável e condição no histórico.
- Cadastro de ferramentas alugadas por tipo e quantidade, alertas de prazo e registro de devolução e condição.
- Visão de cada obra com as ferramentas alugadas ativas, quantidade, locadora e situação do prazo.
- Histórico com registros de materiais, ferramentas próprias e locações, pesquisável por texto, categoria e local.
- Dados de demonstração salvos apenas no navegador; sem banco compartilhado ou módulo financeiro.

## Próximo recorte recomendado

Implementar transferências de materiais entre locais com confirmação de recebimento e histórico de pendências. Manter o foco operacional, sem financeiro, enquanto validamos se os fluxos são simples para a equipe.
