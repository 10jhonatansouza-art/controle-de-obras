# Controle de obras

Protótipo demonstrativo para controlar obras, materiais, ferramentas próprias identificadas individualmente e ferramentas alugadas. Permite registrar entradas, consumo, atualizações de localização/condição, locações e devoluções, consultar o histórico das movimentações e ver as locações ativas em cada obra. Os dados ficam no armazenamento local do navegador; não há banco de dados, acesso compartilhado entre usuários ou módulo financeiro.

## Requisitos

- Node.js 20.19 ou superior
- npm

## Iniciar o servidor local

No terminal, na pasta do projeto:

```bash
npm install
npm run dev
```

O Vite abrirá a tela no navegador. Se não abrir automaticamente, acesse o endereço mostrado no terminal (normalmente `http://localhost:5173`).

## Publicar uma demonstração no GitHub Pages

O projeto inclui uma publicação automática pelo GitHub Actions. Depois de enviar o código para um repositório GitHub:

1. Em **Settings > Pages**, selecione **GitHub Actions** como origem da publicação.
2. Envie as alterações para a branch `main` ou `master`, ou inicie o workflow manualmente na aba **Actions**.
3. Após a conclusão, abra o endereço indicado na execução do workflow.

O GitHub Pages publica uma versão estática. Cada visitante verá os próprios dados de demonstração no navegador; alterações não são compartilhadas entre pessoas.

## Gerar e conferir a versão de produção

```bash
npm run build
npm run preview
```
