import React, { useEffect, useState } from "react";
import ProductModal from "./ProductModal";

export default function ListaProdutos() {
    const [produtos, setProdutos] = useState([]);
    const [selecionado, setSelecionado] = useState(null);

    useEffect(() => {
        fetch("/api/produtos")
            .then(res => res.json())
            .then(setProdutos);
    }, []);

    const recarregar = () => {
        fetch("/api/produtos")
            .then(res => res.json())
            .then(setProdutos);
    };

    return (
        <div>
            {produtos.map(p => (
                <div key={p.id}>
                    <img src={p.foto} alt={p.nome} width={50} />
                    <div>{p.nome}</div>
                    <div>R$ {p.preco}</div>
                    <button onClick={() => setSelecionado(p)}>Ver Detalhes</button>
                </div>
            ))}
            {selecionado && (
                <ProductModal
                    product={selecionado}
                    onClose={() => setSelecionado(null)}
                    onUpdated={recarregar}
                />
            )}
        </div>
    );
}