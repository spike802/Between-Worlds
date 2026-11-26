import { describe, expect, test } from '@jest/globals';
import { Livro } from "./src/Livro.ts";
import { Cliente } from "./src/Cliente.ts";
import { Vendas } from "./src/Vendas.ts";

describe("Testes da classe Vendas", () => {
    test("Deve realizar a venda, calcular o valor à vista e reduzir o estoque", () => {
        const livro = new Livro();
        livro.cadastrarLivro("Clean Code", "Programação", 100.00, "Robert C. Martin", "2008", 464, "978-0132350884", 10);

        const cliente = new Cliente();
        cliente.cadastrarCliente("123.456.789-00", "Maria Souza", "maria@email.com", "Rua A", "96000-000");

        const venda = new Vendas(livro, cliente);
        venda.vender(3);

        expect(venda.valorTotal).toBe(300.00);
        expect(venda.quantidade).toBe(3);
        expect(venda.cliente.nome).toBe("Maria Souza");
        expect(livro.estoque).toBe(7);
    });

    test("Deve aplicar desconto na venda sem alterar o preço original do produto", () => {
        const livro = new Livro();
        livro.cadastrarLivro("Clean Code", "Programação", 100.00, "Robert C. Martin", "2008", 464, "978-0132350884", 10);

        const cliente = new Cliente();
        cliente.cadastrarCliente("123.456.789-00", "Maria Souza", "maria@email.com", "Rua A", "96000-000");

        const venda = new Vendas(livro, cliente);
        venda.vender(2);
        venda.aplicarDesconto(10);

        expect(venda.valorTotal).toBe(180.00);
        expect(livro.preco).toBe(100.00);
    });

    test("Deve lançar erro ao aplicar desconto inválido na venda", () => {
        const livro = new Livro();
        livro.cadastrarLivro("Clean Code", "Programação", 100.00, "Robert C. Martin", "2008", 464, "978-0132350884", 10);

        const cliente = new Cliente();
        const venda = new Vendas(livro, cliente);
        venda.vender(1);

        expect(() => {
            venda.aplicarDesconto(0);
        }).toThrow("Porcentagem de desconto inválida.");

        expect(() => {
            venda.aplicarDesconto(150);
        }).toThrow("Porcentagem de desconto inválida.");
    });

    test("Deve lançar erro ao tentar vender quantidade maior que o estoque", () => {
        const livro = new Livro();
        livro.cadastrarLivro("Clean Code", "Programação", 100.00, "Robert C. Martin", "2008", 464, "978-0132350884", 2);

        const cliente = new Cliente();
        const venda = new Vendas(livro, cliente);

        expect(() => {
            venda.vender(5);
        }).toThrow("Quantidade inválida ou estoque insuficiente.");
    });
});