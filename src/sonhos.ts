// importar apenas aas funções que precisamos utilizar do "fs"
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "fs"

// 1. Definição do Tipo do Dado (Model)
type Sonho = {
    Descrição: String;
    Tipo: String;
    Valor: number;
    Realizado: boolean;
};

// 2. Lista  Inicial de Dados (Mock Data)
const Sonho: Sonho[] = [
    { Descrição: "Viajar para a Disney", Tipo: "Viajar", Valor: 13.000, Realizado: true},
    { Descrição: "Ter um apartamento próprio", Tipo: "Financeiro", Valor: 200.000 , Realizado: false},
    // Adicione mais livros aqui
];

// 3. verificação e Criação do Diretório "dados"
const pasta = "./dados";
if (!existsSync(pasta)) { //verifica a existencia do caminho
    mkdirSync(pasta); //Caso não exista ele cria uma pasta com o nome "data"
}

// 4. Salvando os dadps convertidos na pasta em JSON
const caminho = `${pasta}/Sonho.json`;
writeFileSync(caminho, JSON.stringify(Sonho, null, 2));
console.log("Dados salvos com sucesso! ✅");

// 5. Lendo os dados de volta e convertendo em Objetos
const textoLido = readFileSync(caminho, "utf-8");
const SonhosRealizados: Sonho[] = JSON.parse(textoLido);

// 6. Exibição Formata do Conteúdo Recuperado
console.log("\n === Famosos Vivos ===")
SonhosRealizados.forEach((Sonho, index) => {
    const status = Sonho.Realizado ? "✅Realizado" : "❌Não Realizado";
    console.log(`${index + 1}. ${Sonho.Descrição} - ${Sonho.Tipo} (${Sonho.Valor}) - ${status}`)
});