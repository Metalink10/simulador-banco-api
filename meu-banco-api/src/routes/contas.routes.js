const express = require("express");
const router = express.Router();
router.use(express.json());

let contas = [
  { id: 1, nome: "Lucas", saldo: 1000 },
  { id: 2, nome: "Maria", saldo: 5500 },
  { id: 3, nome: "Pedro", saldo: 3000 },
  { id: 4, nome: "Ana", saldo: 2500 },
];

let destinos = [
  { id: 1, nome: "Conta A", saldo: 0 },
  { id: 2, nome: "Conta B", saldo: 0 },
];

let transferenciasFeitas = [];

router.post("/acesso", (req, res) => {
  const { origem_id } = req.body;
  const contaOrigem = contas.find((conta) => conta.id === origem_id);

  //validar acesso
  if (contaOrigem) {
    return res.json({
      message: "Olá," + contaOrigem.nome + "bem-vindo a sua conta",
    });
  }
  if (contaOrigem != origem_id) {
    return res.json({ message: "Conta não encontrada" });
  }
});

// Lógica de Transferência
router.post("/transfer", (req, res) => {
  const { origem_id, destino_id, valor_transferir } = req.body;
  const valor = parseFloat(valor_transferir);

  const contaOrigem = contas.find((conta) => conta.id === origem_id);
  const contaDestino = destinos.find((destino) => destino.id === destino_id);

  console.log(contaDestino, contaOrigem)

  if (!contaOrigem || !contaDestino) {
    return res.status(404).json({
      message: "Erro: Conta de origem ou destino não encontrada no sistema.",
    });
  }

  if (contaOrigem && contaDestino) {
    if (contaOrigem.saldo < valor) {
      return res.status(400).send("Saldo insuficiente na conta'.");
    } else {
      contaOrigem.saldo -= valor_transferir;
      contaDestino.saldo += valor_transferir;
      return res.json({
        message: "Transferência realizada com sucesso!",
        saldo_origem: contaOrigem.saldo,
        saldo_destino: contaDestino.saldo,
      });
    }
  }
});

// Endpoint para verificar saldo
router.post("/saldo", (req, res) => {
  const { origem_id } = req.body;
  const contaOrigem = contas.find((conta) => conta.id === origem_id);
  if (contaOrigem.id) {
    return res.json({ message: "Seu saldo é: " + contaOrigem.saldo });
  }
  if (contaOrigem.id === undefined) {
    return res.status(404).send("Conta de origem não encontrada.");
  }
});

module.exports = router;
