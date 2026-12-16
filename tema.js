// Corre antes de a página aparecer, para ela não piscar na cor errada. O botão é ligado no pagina.js.
document.documentElement.classList.add('js');
try {
  const tema = localStorage.getItem('tema');
  if (tema === 'light' || tema === 'dark') document.documentElement.dataset.tema = tema;
} catch {
  // Sem acesso ao armazenamento, vale o tema do sistema.
}
