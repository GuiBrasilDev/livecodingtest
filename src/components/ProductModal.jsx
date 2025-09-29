import React, { useState } from "react";

export default function ModalProduto({ produto, onClose, onUpdated }) {
    const [preco, setPreco] = useState(produto.preco);
    const [erro, setErro] = useState("");

    const atualizarPreco = () => {
        fetch(`/api/produtos/${produto.id}/preco`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(preco)
        })
            .then(async res => {
                if (!res.ok) {
                    const msg = await res.text();
                    setErro(msg);
                } else {
                    setErro("");
                    onClose();
                    onUpdated();
                }
            });
    };

    return (
        <div className="modal">
            <h2>{produto.nome}</h2>
            <div>
                <label>Preço:</label>
                <input
                    type="number"
                    value={preco}
                    onChange={e => setPreco(Number(e.target.value))}
                />
            </div>
            <div>{produto.descricao}</div>
            {erro && <div style={{ color: "red" }}>{erro}</div>}
            <button onClick={atualizarPreco}>Atualizar Preço</button>
            <button onClick={onClose}>Fechar</button>
        </div>
    );
}