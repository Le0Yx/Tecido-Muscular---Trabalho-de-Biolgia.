console.log("Iniciando site de Biologia Interativa - Tecido Muscular!");

// Alternar entre seções
function mostrarSecao(secao) {
  document.querySelectorAll(".secao").forEach(function(s) {
    s.classList.remove("ativa");
  });
  document.getElementById(secao).classList.add("ativa");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ================== TOOLTIP DE IMAGEM ==================
function mostrarTooltip(event) {
  const elemento = event.target;
  const tipoTecido = elemento.getAttribute("data-tipo");
  
  if (!tipoTecido) {
    return;
  }
  
  // Esconde todos os tooltips primeiro
  esconderTodosTooltips();
  
  // Mostra o tooltip específico
  const tooltip = document.getElementById(`tooltip-${tipoTecido}`);
  
  if (tooltip) {
    // Posiciona o tooltip próximo ao texto
    const rect = elemento.getBoundingClientRect();
    tooltip.style.left = (rect.left + window.scrollX) + "px";
    tooltip.style.top = (rect.bottom + window.scrollY + 10) + "px";
    
    // Ajusta se o tooltip sair da tela à direita
    const tooltipWidth = 350;
    if (rect.left + tooltipWidth > window.innerWidth) {
      tooltip.style.left = (window.innerWidth - tooltipWidth - 10) + "px";
    }
    
    // Mostra o tooltip
    tooltip.style.display = "block";
  }
}

function esconderTooltip() {
  // Esta função é chamada pelo onmouseout, mas agora usamos esconderTodosTooltips
  esconderTodosTooltips();
}

function esconderTodosTooltips() {
  const tooltips = document.querySelectorAll('.tooltip');
  tooltips.forEach(function(tooltip) {
    tooltip.style.display = 'none';
  });
}

// ================== QUIZ ==================
let pontuacao = { quiz: 0 };
let respondidas = { quiz: 0 };

function responder(botao, correto, tipo) {
  if (botao.classList.contains("respondido")) {
    return;
  }

  botao.parentNode.querySelectorAll("button").forEach(function(b) {
    b.disabled = true;
  });
  botao.classList.add("respondido");

  if (correto) {
    botao.style.backgroundColor = "green";
    pontuacao[tipo]++;
  } else {
    botao.style.backgroundColor = "red";
  }

  respondidas[tipo]++;
  const totalPerguntas = 4;

  if (respondidas[tipo] === totalPerguntas) {
    const resultadoTexto = "Você acertou <strong>" + pontuacao[tipo] + "/" + totalPerguntas + "</strong> perguntas! 🎉";
    document.getElementById("resultado-" + tipo).innerHTML = resultadoTexto;
  }
}