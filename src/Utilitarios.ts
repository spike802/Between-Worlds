import promptSync from 'prompt-sync';
import { Produtos } from './Produto.ts';
import { Livro } from './Livro.ts';
import { ActionFigure } from './ActionFigure.ts';
import { Figurinha } from './Figurinha.ts';
import { Cliente } from './Cliente.ts';
import { Vendas } from './Vendas.ts';
import { salvarProdutos, carregarProdutos, salvarClientes, carregarClientes, salvarVendas, carregarVendas } from './Salvar.ts';

const prompt = promptSync({ sigint: true });

const meusProdutos: Produtos[] = carregarProdutos();
const meusClientes: Cliente[] = carregarClientes();
const minhasVendas: Vendas[] = carregarVendas(meusProdutos, meusClientes);

export function cadastrarProduto(): void {
    console.log("\n1 - Livro | 2 - Action Figure | 3 - Figurinha");
    const tipo = Number(prompt("Tipo de produto: "));

    const nome = prompt("Nome: ") || "";
    const descricao = prompt("Descrição: ") || "";
    const preco = Number(prompt("Preço: ") || 0);
    const estoque = Number(prompt("Estoque: ") || 0);

    try {
        if (tipo === 1) {
            const livro = new Livro();
            const autores = prompt("Autor(es): ") || "";
            const dataPubli = prompt("Data de publicação: ") || "";
            const paginas = Number(prompt("Páginas: ") || 0);
            const isbn = prompt("ISBN: ") || "";

            livro.cadastrarLivro(nome, descricao, preco, autores, dataPubli, paginas, isbn, estoque);
            meusProdutos.push(livro);
        } else if (tipo === 2) {
            const af = new ActionFigure();
            const franquia = prompt("Franquia: ") || "";
            const material = prompt("Material: ") || "";

            af.cadastrarActionFigure(nome, descricao, preco, material, estoque);
            meusProdutos.push(af);
        } else if (tipo === 3) {
            const fig = new Figurinha();
            const colecao = prompt("Coleção: ") || "";
            const raridade = prompt("Raridade: ") || "";

            fig.cadastrarFigurinha(nome, descricao, preco, colecao, raridade, estoque);
            meusProdutos.push(fig);
        } else {
            console.log("Tipo inválido.");
            return;
        }

        salvarProdutos(meusProdutos);
        console.log("Produto cadastrado com sucesso!");
    } catch (erro: any) {
        console.log("Erro:", erro.message);
    }
}

export function mostrarProdutos(): void {
    if (meusProdutos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }

    console.table(meusProdutos.map((produto, num) => ({
        Código: num + 1,
        Nome: produto.nome,
        Descrição: produto.descricao,
        Preço: `R$ ${produto.preco.toFixed(2)}`,
        Estoque: produto.estoque
    })));
}

export function reporEstoque(): void {
    mostrarProdutos();
    if (meusProdutos.length === 0) return;

    const codigo = Number(prompt("Digite o Código do produto: ")) - 1;
    const produto = meusProdutos[codigo];

    if (!produto) {
        console.log("Produto não encontrado.");
        return;
    }

    try {
        const qtd = Number(prompt("Quantidade a adicionar: "));
        produto.adicionarEstoque(qtd);
        salvarProdutos(meusProdutos);
        console.log("Estoque atualizado!");
    } catch (erro: any) {
        console.log("Erro:", erro.message);
    }
}

export function buscarProduto(): void {
    const busca = (prompt("Nome do produto: ") || "").toLowerCase();
    const encontrados = meusProdutos.filter(produto => produto.nome.toLowerCase().includes(busca));

    if (encontrados.length === 0) {
        console.log("Nenhum produto encontrado.");
        return;
    }

    console.table(encontrados.map(produto => ({
        Nome: produto.nome,
        Preço: `R$ ${produto.preco.toFixed(2)}`,
        Estoque: produto.estoque
    })));
}

export function cadastrarCliente(): void {
    const cpf = prompt("CPF: ") || "";
    const nome = prompt("Nome: ") || "";
    const email = prompt("Email: ") || "";
    const endereco = prompt("Endereço: ") || "";
    const cep = prompt("CEP: ") || "";

    const cliente = new Cliente();
    cliente.cadastrarCliente(cpf, nome, email, endereco, cep);

    meusClientes.push(cliente);
    salvarClientes(meusClientes);
    console.log("Cliente cadastrado!");
}

export function mostrarClientes(): void {
    if (meusClientes.length === 0) {
        console.log("Nenhum cliente cadastrado.");
        return;
    }

    console.table(meusClientes.map(cliente => ({
        CPF: cliente.cpf,
        Nome: cliente.nome,
        Email: cliente.email,
        Endereço: cliente.endereco,
        CEP: cliente.cep
    })));
}

export function realizarVenda(): void {
    const cpf = prompt("CPF do cliente: ") || "";
    let clienteEncontrado: Cliente | undefined;

    for (const cliente of meusClientes) {
        if (cliente.cpf === cpf) {
            clienteEncontrado = cliente;
            break;
        }
    }

    if (!clienteEncontrado) {
        console.log("Cliente não encontrado.");
        return;
    }

    mostrarProdutos();
    if (meusProdutos.length === 0) return;

    const numero = Number(prompt("Digite o número do produto: "));
    const produtoEncontrado = meusProdutos[numero - 1];

    if (!produtoEncontrado) {
        console.log("Produto não encontrado.");
        return;
    }

    const qtd = Number(prompt("Quantidade: "));

    try {
        const venda = new Vendas(produtoEncontrado, clienteEncontrado);
        venda.vender(qtd);

        const valorAVista = venda.valorTotal;

        console.log("\nDeseja adicionar desconto nesta compra?");
        console.log("1 - Sim | 2 - Não");
        const opcaoDesconto = Number(prompt("Escolha: "));

        if (opcaoDesconto === 1) {
            const porcentagem = Number(prompt("Porcentagem de desconto (1 a 100): "));
            venda.aplicarDesconto(porcentagem);

            console.log("\n===== RESUMO DA COMPRA =====");
            console.log(`Valor à vista: R$ ${valorAVista.toFixed(2)}`);
            console.log(`Valor com desconto (${porcentagem}%): R$ ${venda.valorTotal.toFixed(2)}`);
        } else {
            console.log("\n===== RESUMO DA COMPRA =====");
            console.log(`Valor à vista: R$ ${valorAVista.toFixed(2)}`);
        }

        minhasVendas.push(venda);
        salvarProdutos(meusProdutos);
        salvarVendas(minhasVendas);
    } catch (erro: any) {
        console.log("Erro:", erro.message);
    }
}

export function mostrarVendas(): void {
    if (minhasVendas.length === 0) {
        console.log("Nenhuma venda registrada.");
        return;
    }

    console.table(minhasVendas.map(venda => ({
        Data: venda.data,
        Cliente: venda.cliente.nome,
        Produto: venda.produto.nome,
        Qtd: venda.quantidade,
        Total: `R$ ${venda.valorTotal.toFixed(2)}`
    })));
}