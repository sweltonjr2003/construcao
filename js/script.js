document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
  }

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const subject = document.getElementById('subject') ? document.getElementById('subject').value : 'Contato pelo site';
      const message = document.getElementById('message').value.trim();
      if (!name || !email || !phone || !message) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Por favor, insira um endereço de e-mail válido.');
        return;
      }
      const whatsappNumber = '244929380982';
      const formattedMessage = encodeURIComponent(
        'Contato pelo Site AcciYou\n\n' +
        'Nome: ' + name + '\n' +
        'E-mail: ' + email + '\n' +
        'Telefone: ' + phone + '\n' +
        'Assunto: ' + subject + '\n\n' +
        'Mensagem:\n' + message
      );
      const whatsappUrl = 'https://api.whatsapp.com/send?phone=' + whatsappNumber + '&text=' + formattedMessage;
      if (confirm('Seu formulário será enviado diretamente para nosso WhatsApp. Deseja continuar?')) {
        form.reset();
        window.open(whatsappUrl, '_blank');
      }
    });
  }
});
