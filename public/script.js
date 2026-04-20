let nome = prompt("Nome:");

let renda = Number(prompt("Renda:"));
while (isNaN(renda)) {
    renda = Number(prompt("Digite um número:"));
}

let qtd = Number(prompt("Quantas despesas (1 a 5):"));
while (isNaN(qtd)) {
    qtd = Number(prompt("Digite um número:"));
}

if (qtd < 1) qtd = 1;
if (qtd > 5) qtd = 5;

let total = 0;

for (let i = 1; i <= qtd; i++) {
    let valor = Number(prompt("Despesa " + i + ":"));

    while (isNaN(valor)) {
        valor = Number(prompt("Digite um número:"));
    }

    total += valor;
}

let sobra = renda - total;
let msg = "";

if (total > renda) {
    msg = "⚠️ Atenção: você gastou mais do que ganhou.";
} else if (sobra >= renda * 0.3) {
    msg = "✅ Ótimo: boa margem de sobra.";
} else {
    msg = "🙂 Ok: dá para melhorar a sobra.";
}

let resultado =
"Nome: " + nome +
"\nRenda: R$ " + renda.toFixed(2) +
"\nDespesas: R$ " + total.toFixed(2) +
"\nSobra: R$ " + sobra.toFixed(2) +
"\n" + msg;

alert(resultado);
console.log(resultado);