/* =========================
   HEADER & MENU (fora do DOMContentLoaded
   pois não dependem do DOM da página)
========================= */
fetch('../components/header.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('header-placeholder').innerHTML = html;
  });

fetch('../components/menuoptions.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('menuOptions').innerHTML = html;
  });

/* =========================
   LÓGICA PRINCIPAL
========================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ── Elementos ── */
  const btnSalvarPerfil    = document.getElementById('btnSalvarPerfil');
  const btnAlterarSenha    = document.getElementById('btnAlterarSenha');

  const nomeInput          = document.getElementById('nome');
  const emailInput         = document.getElementById('email');
  const senhaInput         = document.getElementById('senha');
  const confirmarSenhaInput= document.getElementById('confirmarSenha');

  const nomeError          = document.getElementById('nomeError');
  const emailError         = document.getElementById('emailError');
  const senhaError         = document.getElementById('senhaError');

  const strengthFill       = document.getElementById('strengthFill');
  const strengthLabel      = document.getElementById('strengthLabel');

  const darkModeToggle     = document.getElementById('darkMode');

  /* ── Modal de confirmação ── */
  const modalConfirmacao   = document.getElementById('modalConfirmacao');
  const btnFecharModal     = document.getElementById('btnFecharModal');
  const modalMensagem      = document.getElementById('modalMensagem');

  /* Guarda de segurança */
  const elementos = [
    btnSalvarPerfil, btnAlterarSenha,
    nomeInput, emailInput, senhaInput, confirmarSenhaInput
  ];
  if (elementos.some(el => !el)) {
    console.error('Algum elemento do formulário não foi encontrado no HTML.');
    return;
  }

  /* =========================
     MODAL DE CONFIRMAÇÃO
  ========================= */
  function abrirModal(mensagem = 'Suas informações foram alteradas com sucesso!') {
    modalMensagem.textContent = mensagem;
    modalConfirmacao.classList.add('ativo');
  }

  function fecharModal() {
    modalConfirmacao.classList.remove('ativo');
  }

  /* Fecha ao clicar no botão OK */
  btnFecharModal.addEventListener('click', fecharModal);

  /* Fecha ao clicar fora do card */
  modalConfirmacao.addEventListener('click', (e) => {
    if (e.target === modalConfirmacao) fecharModal();
  });

  /* Fecha com ESC */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fecharModal();
  });

  /* =========================
     TOAST (mantido para erros)
  ========================= */
  function showToast(msg, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.classList.add('toast', type === 'error' ? 'toast-error' : 'toast-success');
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  /* =========================
     HELPERS
  ========================= */
  function mostrarErro(el) { if (el) el.style.display = 'block'; }
  function esconderErro(el) { if (el) el.style.display = 'none'; }
  function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* =========================
     VALIDAÇÃO EM TEMPO REAL
  ========================= */
  nomeInput.addEventListener('input', () => {
    nomeInput.value.trim().length < 3
      ? mostrarErro(nomeError)
      : esconderErro(nomeError);
  });

  emailInput.addEventListener('input', () => {
    validarEmail(emailInput.value.trim())
      ? esconderErro(emailError)
      : mostrarErro(emailError);
  });

  confirmarSenhaInput.addEventListener('input', () => {
    senhaInput.value !== confirmarSenhaInput.value
      ? mostrarErro(senhaError)
      : esconderErro(senhaError);
  });

  senhaInput.addEventListener('input', () => {
    const senha = senhaInput.value;
    let forca = 0;

    if (senha.length >= 8)          forca++;
    if (/[A-Z]/.test(senha))        forca++;
    if (/[0-9]/.test(senha))        forca++;
    if (/[^A-Za-z0-9]/.test(senha)) forca++;

    strengthFill.style.width = (forca * 25) + '%';

    const niveis = [
      { label: 'Senha fraca',  cor: '#e63946' },
      { label: 'Senha fraca',  cor: '#e63946' },
      { label: 'Senha média',  cor: '#ffb703' },
      { label: 'Senha média',  cor: '#ffb703' },
      { label: 'Senha forte',  cor: '#2a9d8f' },
    ];
    strengthLabel.textContent       = niveis[forca].label;
    strengthFill.style.background   = niveis[forca].cor;

    if (confirmarSenhaInput.value && senha !== confirmarSenhaInput.value) {
      mostrarErro(senhaError);
    } else {
      esconderErro(senhaError);
    }
  });

  /* =========================
     SALVAR PERFIL
  ========================= */
  function salvarPerfil() {
    const nome  = nomeInput.value.trim();
    const email = emailInput.value.trim();
    let valido  = true;

    if (nome.length < 3) { mostrarErro(nomeError);  valido = false; }
    else                   esconderErro(nomeError);

    if (!validarEmail(email)) { mostrarErro(emailError); valido = false; }
    else                        esconderErro(emailError);

    if (!valido) {
      showToast('Corrija os campos inválidos', 'error');
      return;
    }

    /* ✅ Sucesso → abre o modal de confirmação */
    abrirModal('Perfil salvo com sucesso!');
  }

  /* =========================
     ALTERAR SENHA
  ========================= */
  function alterarSenha() {
    const senha    = senhaInput.value;
    const confirmar= confirmarSenhaInput.value;

    if (senha.length < 8) {
      showToast('A senha precisa ter pelo menos 8 caracteres', 'error');
      return;
    }

    if (senha !== confirmar) {
      mostrarErro(senhaError);
      showToast('As senhas não coincidem', 'error');
      return;
    }

    esconderErro(senhaError);

    /* ✅ Sucesso → abre o modal de confirmação */
    abrirModal('Senha alterada com sucesso!');

    /* Limpa os campos após salvar */
    senhaInput.value         = '';
    confirmarSenhaInput.value= '';
    strengthFill.style.width = '0%';
    strengthLabel.textContent= '';
  }

  /* =========================
     EVENTS
  ========================= */
  btnSalvarPerfil.addEventListener('click', salvarPerfil);
  btnAlterarSenha.addEventListener('click', alterarSenha);

  /* =========================
     DARK MODE
  ========================= */
  if (localStorage.getItem('darkMode') === 'true') {
    darkModeToggle.checked = true;
    document.body.classList.add('dark');
  }

  darkModeToggle.addEventListener('change', function () {
    document.body.classList.toggle('dark', this.checked);
    localStorage.setItem('darkMode', this.checked);
  });
});