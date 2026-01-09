# 🏦 Simulador de API Bancária - Node.js

Este projeto é uma API RESTful desenvolvida para simular operações bancárias essenciais, focada em segurança lógica, tratamento de erros e organização de código profissional (Arquitetura de Controllers).

## 🚀 Tecnologias
- **Node.js**
- **Express.js** (Framework)
- **Git/GitHub** (Versionamento)

## 🛠️ Estrutura do Projeto
O código foi organizado seguindo o padrão de separação de responsabilidades:
- `App.js`: Configuração e inicialização do servidor.
- `src/routes/`: Definição dos endpoints da API.
- `src/controllers/`: Inteligência do negócio e lógica das transações.

## 🔒 Camadas de Segurança e Regras de Negócio
Para garantir a integridade financeira das operações, implementei:
- **Cláusulas de Guarda:** Validação rigorosa da existência de contas de origem e destino antes de qualquer operação.
- **Prevenção de Saldo Negativo:** Bloqueio de transferências que excedam o saldo disponível.
- **Blindagem de Entrada:** Uso de `parseFloat` e validação de números positivos para evitar bugs de "dinheiro infinito" ou valores inválidos.
- **Bloqueio de Auto-Transferência:** Impede que um usuário transfira fundos para o próprio ID.

## 📋 Endpoints Principais
- `POST /api/acesso`: Valida acesso à conta.
- `POST /api/saldo`: Consulta o saldo atual de forma segura.
- `POST /api/transfer`: Realiza a transferência entre contas com atualização em tempo real.

## ⚙️ Como executar
1. Clone o repositório: `git clone [LINK_DO_SEU_REPO]`
2. Entre na pasta: `cd meu-banco-api`
3. Instale as dependências: `npm install`
4. Inicie o servidor: `node App.js`
