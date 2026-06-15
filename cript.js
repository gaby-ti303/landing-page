const orbes = document.querySelectorAll('.orbe');
const visor = document.getElementById('texto-visor');

orbes.forEach(orbe => {
    orbe.addEventListener('click', () => {
        // Remove a classe 'ativo' de todos os botões anteriores
        orbes.forEach(o => o.classList.remove('ativo'));
        
        // Adiciona a classe 'ativo' no botão clicado
        orbe.classList.add('ativo');
        
        // Pega a mensagem personalizada direto do HTML
        const novaMensagem = orbe.getAttribute('data-mensagem');
        
        // Adiciona efeito de sumir rápido, troca o texto e reaparece
        visor.style.opacity = 0;
        
        setTimeout(() => {
            visor.textContent = novaMensagem;
            visor.style.color = "#ffffff"; // Deixa o texto ativo mais brilhante
            visor.style.opacity = 1;
        }, 300);
    });
});