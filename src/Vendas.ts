import { Cliente } from "./Cliente.ts";
import { Produtos } from "./Produto.ts";

export class Vendas {
    private _produto: Produtos;
    private _cliente: Cliente;
    private _quantidade: number;
    private _valorTotal: number;
    private _data: string;

    constructor(produto: Produtos, cliente: Cliente, quantidade: number = 0, data: string = new Date().toLocaleDateString("pt-BR")) {
        this._produto = produto;
        this._cliente = cliente;
        this._quantidade = quantidade;
        this._valorTotal = produto.preco * quantidade;
        this._data = data;
    }

    public vender(quantidade: number): void {
        this._produto.reduzirEstoque(quantidade);
        this._quantidade = quantidade;
        this._valorTotal = Number((this._produto.preco * quantidade).toFixed(2));
    }

    public aplicarDesconto(porcentagem: number): void {
        if (porcentagem <= 0 || porcentagem > 100) {
            throw new Error("Porcentagem de desconto inválida.");
        }
        const desconto = this._valorTotal * (porcentagem / 100);
        this._valorTotal = Number((this._valorTotal - desconto).toFixed(2));
    }

    public get produto(): Produtos { return this._produto; }
    public get cliente(): Cliente { return this._cliente; }
    public get quantidade(): number { return this._quantidade; }
    public get valorTotal(): number { return this._valorTotal; }
    public get data(): string { return this._data; }
}