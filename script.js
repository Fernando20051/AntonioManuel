document.addEventListener('DOMContentLoaded', function() {
    
    let deferredPrompt;
    const banner = document.getElementById('banner-instalar');
    const btnInstalar = document.getElementById('btn-banner-instalar');
    const btnFechar = document.getElementById('btn-fechar-banner');

    // 1. Quando o Chrome diz que pode instalar, mostramos o banner
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        
        // Desliza o banner para baixo após 1 segundo
        setTimeout(() => {
            if(banner) banner.classList.add('ativo');
        }, 1000);

        // Fecha sozinho após 30 segundos (30000 ms)
        setTimeout(() => {
            if (banner && banner.classList.contains('ativo')) {
                banner.classList.remove('ativo'); // Desliza para cima
            }
        }, 30000); 
    });

    // 2. Se clicar em Instalar
    if (btnInstalar) {
        btnInstalar.addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt(); // Abre a janela do Chrome
                const { outcome } = await deferredPrompt.userChoice;
                deferredPrompt = null;
                banner.classList.remove('ativo'); // Esconde
            }
        });
    }

    // 3. Se clicar no X
    if (btnFechar) {
        btnFechar.addEventListener('click', () => {
            banner.classList.remove('ativo'); // Desliza para cima
        });
    }

window.mostrarBarra = function(estado, mensagem) {
    const barra = document.getElementById('barra-progresso');
    const texto = document.getElementById('barra-texto');
 if (!barra || !texto) return;

    barra.className = 'barra-progresso ativa ' + estado;
    texto.textContent = mensagem;

    if (estado === 'sucesso' || estado === 'erro') {
        setTimeout(() => {
            barra.classList.remove('ativa');
        }, 3000);
    }
};

const barraFechar = document.getElementById('barra-fechar');
if (barraFechar) {
    barraFechar.addEventListener('click', function() {
        document.getElementById('barra-progresso').classList.remove('ativa');
    });
}

// 1. Menu Hambúrguer (Lógica Corrigida)
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');

if(menuBtn && navMenu) {
// Abre e fecha ao clicar no botão (X)
    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuBtn.classList.toggle('ativo');
    });

   const linksNav = navMenu.querySelectorAll('a');
    
linksNav.forEach(link => {
link.addEventListener('click', () => {
navMenu.classList.remove('active');
menuBtn.classList.remove('ativo');
        });
    });
}   

// 2. Abrir e Fechar Modais
    window.abrirModal = function(id) {
        document.getElementById(id).style.display = 'flex';
    };
    window.fecharModal = function(id) {
        document.getElementById(id).style.display = 'none';
    };

    document.getElementById('btn-sobre').addEventListener('click', () => abrirModal('modal-sobre'));
    document.getElementById('btn-comunidade').addEventListener('click', () => abrirModal('modal-comunidade'));
    document.getElementById('btn-entrar').addEventListener('click', () => abrirModal('modal-login'));

window.aceitarTermos = function(tipo) {
const checkbox = document.getElementById('aceito-' + tipo);
    
if (!checkbox.checked) {
 mostrarBarra('erro', 'Tens de marcar a caixa para concordar.');
        return;
    }

mostrarBarra('carregando', 'A registar o teu consentimento...');

setTimeout(() => {

const texto = `*NOVO CONSENTIMENTO REGISTADO*\n\nO cliente aceitou os *${tipo.toUpperCase()}* do site.`;
 const linkWhats = `https://wa.me/244957335202?text=${encodeURIComponent(texto)}`;
        
mostrarBarra('sucesso', 'Aceite registado! Obrigado.');
window.open(linkWhats, '_blank');
        
// Fecha o modal e limpa a caixa
fecharModal('modal-' + tipo);
        checkbox.checked = false;
    }, 1000);
};  

    // 3. Alternar Abas no Modal de Login (Entrar, Cadastro, Recuperar)
    window.mudarAba = function(aba) {
        document.getElementById('aba-login').style.display = 'none';
        document.getElementById('aba-cadastro').style.display = 'none';
        document.getElementById('aba-reset').style.display = 'none';
        document.getElementById(aba).style.display = 'block';
    };

    // Fechar modal ao clicar fora
    window.onclick = function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = "none";
        }
    };

const MEU_NUMERO = "244957335202";
const meuLink = document.createElement('a');
meuLink.href = 'https://chat.whatsapp.com/FOh33nqyaecJQBmHHE9vSZ';
meuLink.target = "_blank";

// 3. Formulário de Comunidade (O MAIS IMPORTANTE)
const formComunidadeReal = document.getElementById('form-comunidade-real');
if (formComunidadeReal) {
    formComunidadeReal.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Apanhar todos os valores
        const nome = document.getElementById('com-nome').value;
        const idade = document.getElementById('com-idade').value || 'Não informada';
        const telefone = document.getElementById('com-telefone').value;
        const area = document.getElementById('com-area').value;
        const habilidade = document.getElementById('com-habilidade').value;
        const sabe = document.getElementById('com-sabe').value;
        const disp = document.getElementById('com-disponibilidade').value;
        const motivo = document.getElementById('com-motivo').value;

        mostrarBarra('carregando', 'A processar a tua candidatura...');

        setTimeout(() => {
            // Formatar uma mensagem MUITO organizada para ti
const texto = `*NOVA CANDIDATURA À COMUNIDADE*\n\n` +`*Nome:* ${nome}\n` +`*Idade:* ${idade}\n` +`*Telefone:* ${telefone}\n` + `*Área:* ${area}\n` + `*Nível:* ${habilidade}\n` +`*Habilidades:* ${sabe}\n` +
`*Disponibilidade:* ${disp}\n` +
`*Motivo:* ${motivo}`;
// Envia para o TEU número
const linkWhats = `https://wa.me/${MEU_NUMERO}?text=${encodeURIComponent(texto)}`;
mostrarBarra('sucesso', 'Candidatura pronta! Aguarde a resposta do desenvolvedor...');
window.open(linkWhats, '_blank');
    formComunidadeReal.reset();
fecharModal('modal-comunidade');
        }, 1500);
    });
}

// ==========================================
// 8. CHATBOT INTELIGENTE (Baseado em Regras)
// ==========================================
window.abrirChat = function() {
    document.getElementById('chat-window').style.display = 'flex';
    // Esconde o botão verde do WhatsApp para não sobrepor
    const btnWhats = document.querySelector('.btn-whatsapp-flutuante');
    if(btnWhats) btnWhats.style.display = 'none';
};

window.fecharChat = function() {
    document.getElementById('chat-window').style.display = 'none';
    // Mostra o botão verde novamente
    const btnWhats = document.querySelector('.btn-whatsapp-flutuante');
    if(btnWhats) btnWhats.style.display = 'flex';
};

const abrirChatBtn = document.getElementById('abrir-chat');
const abrirChatBtn1 = document.getElementById('abrir-chat1');
if(abrirChatBtn || abrirChatBtn1)
abrirChatBtn.addEventListener('click', abrirChat);
abrirChatBtn1.addEventListener('click', abrirChat);
const fecharChatBtn = document.getElementById('fechar-chat');
if(fecharChatBtn) fecharChatBtn.addEventListener('click', fecharChat);

const chatSend = document.getElementById('chat-send');
const chatInput = document.getElementById('chat-input');
const chatBody = document.getElementById('chat-body');

function adicionarMensagem(texto, tipo) {
    const div = document.createElement('div');
    div.className = tipo === 'bot' ? 'mensagem-bot' : 'mensagem-user';
    div.innerHTML = texto; // Usamos innerHTML para podermos colocar links
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight; // Rola para o fim
}

if(chatSend && chatInput && chatBody) {
    chatSend.addEventListener('click', function() {
        const texto = chatInput.value.trim();
if (texto === ''){
 chatInput.style.border='2px solid #FF1616';   
 return;}
else
 chatInput.style.border='2px solid #2563eb';   
 
 adicionarMensagem(texto, 'user');
        chatInput.value = '';
 // O Bot a "pensar" por 1 segundo
 setTimeout(() => {
const msg = texto.toLowerCase();
    let resposta = "";

 if (msg.includes('preço') || msg.includes('custo') || msg.includes('quanto') || msg.includes('valor')) {
meuLink.textContent = 'Agora.';
resposta = `Os preços variam consoante a complexidade do projecto. <br><br>Se precisares de <strong>urgência</strong>, o valor pode sofrer um acréscimo. Para um orçamento exato, fala comigo ${meuLink}!`;
            }
else if (msg.includes('sistema') || msg.includes('funciona') || msg.includes('pedir') || msg.includes('solicitar') || msg.includes('serviço')) {
 resposta = "O nosso sistema é muito simples! <br><br>1. Clica em <strong>'Entrar'</strong> no menu para criares a tua conta.<br>2. Na tua Área do Cliente, clica em <strong>'Novo Pedido'</strong>.<br>3. Descreve o que precisas e envia. <br><br>Acompanha o estado do projeto diretamente no teu painel!";
        } 
else if (msg.includes('login') || msg.includes('cadastro') || msg.includes('conta') || msg.includes('senha') || msg.includes('registar')) {
resposta = "Para aceder à Área do Cliente, basta clicares no botão <strong>'Entrar'</strong> no topo do site. Se ainda não tiveres conta, clica em 'Criar Conta' e preenche os teus dados. É rápido e seguro! Se te esqueceres da senha, podes recuperá-la na página de login.";
        }
else if (msg.includes('seguro') || msg.includes('dados') || msg.includes('hacker') || msg.includes('proteção') || msg.includes('firebase')) {
 resposta = "A segurança é a nossa prioridade! O sistema usa ferramentas avançada de segurança (tecnologia do Google) para proteger as tuas senhas e dados. Ninguém além de ti e do António tem acesso aos teus pedidos.";
        }
else if (msg.includes('comunidade') || msg.includes('equipa') || msg.includes('trabalhar') || msg.includes('vaga')) {
 resposta = "A comunidade é a equipa que ajuda o António nos projectos. Se queres fazer parte, vai ao menu <strong>'Comunidade'</strong>, preenche o formulário com as tuas habilidades e eu entro em contacto!";
        }
else if (msg.includes('tempo') || msg.includes('prazo') || msg.includes('demora') || msg.includes('quando')) {
resposta = "Os prazos variam conforme o projecto: <br>• <strong>Sites Simples:</strong> 5 a 7 dias.<br>• <strong>Aplicações Complexas:</strong> 2 a 4 semanas.<br>• <strong>Documentos/Currículos:</strong> 24 a 48 horas.<br><br>Se for urgente, fala comigo no WhatsApp para tentarmos acelerar!";
 }

else if (msg.includes('quem') || msg.includes('antónio') || msg.includes('antonio') || msg.includes('criador')|| msg.includes('antônio')) {
resposta = "Sou o assistente virtual do <strong>António Manuel</strong>. Ele é desenvolvedor web, programador e estudante de Cibersegurança . O foco dele é criar soluções seguras, transparentes e eficaz para os clientes.";
}
else if (msg.includes('comunidade') || msg.includes('equipa') || msg.includes('trabalhar')) {
resposta = "A comunidade é a equipa de colegas e amigos do António. Juntos, dividimos tarefas para entregar sites, documentos e suporte técnico com alta qualidade. Se queres fazer parte, clica no menu 'Comunidade' e preenche a candidatura!";}
else if (msg.includes('serviço') || msg.includes('faz') || msg.includes('fazes')) {
resposta = "O António e a equipa fazem de tudo um pouco na área da informática: <br>• Criação de Sites e Apps<br>• Documentos e CVs<br>• Trabalhos Académicos<br>• Hardware e Redes<br>• Segurança Digital e Mais.";
 }
else if (msg.includes('ganha') || msg.includes('ganho') || msg.includes('programador')|| msg.includes('desenvolvedor') || msg.includes('pagam')) {
resposta = "Tudo depende da sua produtividade, criação e paciência (alguns casos)<br>• Criação de Sites e Apps se o rendimento for alto, ganha mais<br>• Documentos e CVs se o rendimento for alto, ganha mais<br>• Trabalhos Académicos se o rendimento for alto, ganha mais<br>• Hardware e Redes se o rendimento for alto, ganha mais<br>• Segurança Digital e Mais. Dependem do problema detectado.";
}
else if (msg.includes('whatsapp') || msg.includes('contacto') || msg.includes('falar')) {
resposta = 'Podes falar directamente com o António clicando <a href="https://wa.me/244957335202" target="_blank" style="color:#2563eb; font-weight:bold;">aqui neste link</a>. Ele responde o mais rápido possível!';
}
else if (msg.includes('és') || msg.includes('ia') || msg.includes('criado por') || msg.includes('criador') || msg.includes('você') || msg.includes('empresa') || msg.includes('Quem  é antónio manuel')) {
resposta = "Sim, sou um Assistente digital crido por António Manuel na empresa António Manuel (AM).";
}
else if (msg.includes('olá') || msg.includes('oi') || msg.includes('bom dia') || msg.includes('boa tarde')) {
resposta = "Olá! Em que posso ajudar hoje? Podes perguntar sobre preços, prazos, quem é o António, ou o que a comunidade faz.";
}
 else {
}
adicionarMensagem(resposta, 'bot');
        }, 1000);
    });

// Permitir enviar com a tecla Enter
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            chatSend.click();
        }
    });
}

// 6. Carrossel Automático (Slideshow)
const slides = document.querySelectorAll('.slide');
if (slides.length > 0) {
  let slideAtual = 0;
  
  function mudarSlide() {
    // Tira a classe 'active' da imagem atual
    slides[slideAtual].classList.remove('active');
    
    // Passa para a próxima imagem
    slideAtual = (slideAtual + 1) % slides.length;
    
    // Adiciona 'active' à nova imagem
    slides[slideAtual].classList.add('active');
  }

  // Muda a imagem a cada 3000 milissegundos (3 segundos)
  setInterval(mudarSlide, 3000);
}
// ==========================================
// 5. FORMULÁRIO: COMUNIDADE (Lógica Melhorada)
// ==========================================
const formComunidade = document.getElementById('form-comunidade-real');
if (formComunidade) {
    formComunidade.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nome = document.getElementById('com-nome').value;
        const telefone = document.getElementById('com-telefone').value;
        const area = document.getElementById('com-area').value;
        const habilidade = document.getElementById('com-habilidade').value;
        const sabe = document.getElementById('com-sabe').value;
        const disp = document.getElementById('com-disponibilidade').value;
        const motivo = document.getElementById('com-motivo').value;

        if(!nome || !telefone || !area || !habilidade || !sabe) {
            mostrarBarra('erro', 'Preenche os campos obrigatórios (*).');
            return;
        }

        // 1. Mostra a barra azul
        mostrarBarra('carregando', 'A processar a tua candidatura...');

        // 2. Muda o texto do botão para dar feedback visual
        const btnSubmit = formComunidade.querySelector('button[type="submit"]');
        const textoOriginal = btnSubmit.innerHTML;
        btnSubmit.innerHTML = 'A abrir o WhatsApp...';
        btnSubmit.disabled = true;

        setTimeout(() => {
            const texto = `*NOVA CANDIDATURA À COMUNIDADE*\n\n` +
                          `*Nome:* ${nome}\n` +
                          `*Telefone:* ${telefone}\n` +
                          `*Área:* ${area}\n` +
                          `*Nível:* ${habilidade}\n` +
                          `*Habilidades:* ${sabe}\n` +
                          `*Disponibilidade:* ${disp}\n` +
                          `*Motivo:* ${motivo}`;
            
            const linkWhats = `https://wa.me/${MEU_NUMERO}?text=${encodeURIComponent(texto)}`;
            
            // 3. Barra verde de sucesso
            mostrarBarra('sucesso', 'Candidatura pronta! Abre o WhatsApp para enviar.');
            
            // 4. Abre o WhatsApp
            window.open(linkWhats, '_blank');
            
            // 5. Limpa o formulário e restaura o botão APÓS 3 segundos (dá tempo para o utilizador ver)
            setTimeout(() => {
                formComunidade.reset();
                btnSubmit.innerHTML = textoOriginal;
                btnSubmit.disabled = false;
                
                // Opcional: Fecha a janela automaticamente após 5 segundos (dá tempo do utilizador voltar ao site)
                fecharModal('modal-comunidade');
            }, 3000);

        }, 1500);
    });
}

// ==========================================
// 4. FORMULÁRIO: SOBRE (Contacto Rápido Melhorado)
// ==========================================
const formContacto = document.getElementById('form-contacto-rapido');
if (formContacto) {
    formContacto.addEventListener('submit', function(e) {
        e.preventDefault();
        const nome = document.getElementById('contacto-nome').value;
        const mensagem = document.getElementById('contacto-mensagem').value;
        
        if(!nome || !mensagem) {
            mostrarBarra('erro', 'Por favor, preenche todos os campos.');
            return;
        }

        mostrarBarra('carregando', 'A preparar a tua mensagem...');
        
        const btnSubmit = formContacto.querySelector('button[type="submit"]');
        const textoOriginal = btnSubmit.innerHTML;
        btnSubmit.innerHTML = 'A abrir o WhatsApp...';
        btnSubmit.disabled = true;

        setTimeout(() => {
            const textoFormatado = `Olá António! Meu nome é ${nome}. Preciso de ajuda com o seguinte: ${mensagem}`;
            const linkWhatsApp = `https://wa.me/${MEU_NUMERO}?text=${encodeURIComponent(textoFormatado)}`;
            
            mostrarBarra('sucesso', 'Mensagem pronta! Abre o WhatsApp para enviar.');
            window.open(linkWhatsApp, '_blank');
            
            setTimeout(() => {
                formContacto.reset();
                btnSubmit.innerHTML = textoOriginal;
                btnSubmit.disabled = false;
                fecharModal('modal-sobre');
            }, 3000);
        }, 1200);
    });
}
  
  // --- LÓGICA DOS CARTÕES DE SERVIÇO ---
  const linksServico = document.querySelectorAll('.card-link');
  linksServico.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const user = firebase.auth().currentUser;
      if (user) { window.location.href = "painel.html"; } 
      else { window.location.href = "login.html"; }
    });
  });

  // --- LÓGICA DO BOTÃO "PAINEL DO CLIENTE" ---
  const btnPainel = document.getElementById('btn-painel-cliente');
  if (btnPainel) {
    btnPainel.addEventListener('click', function(e) {
      e.preventDefault();
      const user = firebase.auth().currentUser;
      
      if (user) {
        
        window.location.href = "painel.html"; 
} else {
        window.location.href = "login.html"; 
      }
    });
  }
    
});