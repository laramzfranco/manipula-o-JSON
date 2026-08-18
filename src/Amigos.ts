// importar apenas as funções que precisamos utilizar do "fs"
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "fs";

// 1. Definição do Tipo do Dado (Model)

type Famoso = {
    nome: string;
    Nacionalidade: string;
    Idade: number;
    vivo: boolean;
};

type melhoramigo = {
    nome: string;
    ondeconheci: string;
    hobbies: string[];
    famosofavorito: Famoso[];
};

// 2. Lista de famosos

const famosos: Famoso[] = [
    { nome: "Taylor Swift", Nacionalidade: "Americana", Idade: 36, vivo: true },
    { nome: "Michael Jackson", Nacionalidade: "Americano", Idade: 50, vivo: false },
    { nome: "Fernanda Montenegro", Nacionalidade: "Brasileira", Idade: 96, vivo: true }
];

// 3. Lista de melhores amigos

const melhoresamigos: melhoramigo[] = [
    {
        nome: "Letycia",
        ondeconheci: "Escola",
        hobbies: ["Dançar", "Academia"],
        famosofavorito: [famosos[0]!]
    },
    {
        nome: "Ryana",
        ondeconheci: "Escola",
        hobbies: ["Música", "Vôlei"],
        famosofavorito: [famosos[1]!]
    },
    {
        nome: "Ligya",
        ondeconheci: "Escola",
        hobbies: ["Volei", "Maquiagem"],
        famosofavorito: [famosos[2]!]
    },
    {
        nome: "Lidia",
        ondeconheci: "Escola",
        hobbies: ["Cozinhar", "Ler"],
        famosofavorito: [famosos[0]!]
    }
];

// Criando a pasta "dados"

const pasta = "./dados";

if (!existsSync(pasta)) {
    mkdirSync(pasta);
}

// 4. Salvando os dados convertidos na pasta de JSON

const caminho = `${pasta}/melhoresamigos.json`;

writeFileSync(caminho, JSON.stringify(melhoresamigos, null, 2));

console.log("Dados salvos com sucesso! ✅");

// 5. Lendo os dados de volta e convertendo em objetos

const textoLido = readFileSync(caminho, "utf-8");

const melhoramigoRecuperados: melhoramigo[] = JSON.parse(textoLido);

// 6. Exibição formatada do conteúdo recuperado

console.log("\n==== Melhores Amigos ====");

melhoramigoRecuperados.forEach((melhoramigo, index) => {
    console.log(
        `${index + 1}. ${melhoramigo.nome} - (Conheci em: ${melhoramigo.ondeconheci}) - Hobbies: ${melhoramigo.hobbies.join(", ")} - Famoso Favorito: ${melhoramigo.famosofavorito.map(famoso => famoso.nome).join(", ")}`
    );
});