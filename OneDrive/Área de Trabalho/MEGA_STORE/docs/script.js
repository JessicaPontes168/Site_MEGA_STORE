function abrirWhats() {
    const numero = "5588999999999";
    const mensagem = "Olá, quero mais informações!";
    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`);
}

function comprar(produto) {
    const numero = "5588999999999";
    const mensagem = `Olá, quero comprar o ${produto}`;
    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`);
}

function servico(tipo) {
    const numero = "5588999999999";
    const mensagem = `Olá, quero solicitar ${tipo}`;
    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`);
}