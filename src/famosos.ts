// importar apenas aas funções que precisamos utilizar do "fs"
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "fs"

// 1. Definição do Tipo do Dado (Model)
type Famoso = {
    nome: String;
    Nacionalidade: String;
    Idade: number;
    vivo: boolean;
};

// 2. Lista  Inicial de Dados (Mock Data)
const famosos: Famoso[] = [
    { nome: "Taylor Swift", Nacionalidade: "Americana", Idade: 36, vivo: true},
    { nome: "Michael Jackson", Nacionalidade: "Americano", Idade: 50, vivo: false},
    { nome: "Fernanda Montenegro", Nacionalidade: "Brasileira", Idade: 96, vivo: true}
    // Adicione mais livros aqui
];

// 3. verificação e Criação do Diretório "dados"
const pasta = "./dados";
if (!existsSync(pasta)) { //verifica a existencia do caminho
    mkdirSync(pasta); //Caso não exista ele cria uma pasta com o nome "data"
}

// 4. Salvando os dadps convertidos na pasta em JSON
const caminho = `${pasta}/famosos.json`;
writeFileSync(caminho, JSON.stringify(famosos, null, 2));
console.log("Dados salvos com sucesso! ✅");

// 5. Lendo os dados de volta e convertendo em Objetos
const textoLido = readFileSync(caminho, "utf-8");
const famososvivos: Famoso[] = JSON.parse(textoLido);

// 6. Exibição Formata do Conteúdo Recuperado
console.log("\n === Famosos Vivos ===")
famososvivos.forEach((famosos, index) => {
    const status = famosos.vivo ? "✅Vivo" : "❌Morto";
    console.log(`${index + 1}. ${famosos.nome} - ${famosos.Nacionalidade} (${famosos.Idade}) - ${status}`)
});
