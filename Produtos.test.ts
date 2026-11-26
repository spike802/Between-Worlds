import { describe, expect, test } from '@jest/globals';
import { Produtos } from "./src/Produto.ts";
import { Livro } from "./src/Livro.ts";
import { ActionFigure } from "./src/ActionFigure.ts";
import { Figurinha } from "./src/Figurinha.ts";

describe("Testes de Produtos e Subclasses", () => {
    test("Deve cadastrar Livro, ActionFigure e Figurinha e adicionar estoque corretamente", () => {
        const livro = new Livro();
        livro.cadastrarLivro("O Hobbit", "Fantasia", 59.90, "Tolkien", "1937", 310, "978-8595084742", 10);
        livro.adicionarEstoque(5);

        const actionFigure = new ActionFigure();
        actionFigure.cadastrarActionFigure("Goku", "Boneco articulado", 199.90, "PVC", 3);

        const figurinha = new Figurinha();
        figurinha.cadastrarFigurinha("Neymar", "Figurinha brilhante", 10.00, "Copa", "Rara", 50);

        expect(livro.nome).toBe("O Hobbit");
        expect(livro.isbn).toBe("978-8595084742");
        expect(livro.estoque).toBe(15);
        expect(actionFigure.material).toBe("PVC");
        expect(figurinha.raridade).toBe("Rara");
    });

    test("Deve lançar erro ao definir preço negativo", () => {
        const produto = new Produtos();

        expect(() => {
            produto.preco = -15;
        }).toThrow("Preço inválido.");
    });

    test("Deve lançar erro ao tentar adicionar estoque zero ou negativo", () => {
        const livro = new Livro();
        livro.cadastrarLivro("Duna", "Ficção", 80, "Frank Herbert", "1965", 680, "12345", 5);

        expect(() => {
            livro.adicionarEstoque(0);
        }).toThrow("Quantidade inválida.");

        expect(() => {
            livro.adicionarEstoque(-3);
        }).toThrow("Quantidade inválida.");
    });
});