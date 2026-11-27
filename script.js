/* Número encontrado em diretório público independente; confirme com o motel antes de publicar. */
const MOTEL_WHATSAPP = '5546999386653';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
menuButton?.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Abrir menu');
}));

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Usa a data local do dispositivo para impedir que a pessoa escolha um dia passado.
const dateInput = document.querySelector('#booking-date');
if (dateInput) {
  const now = new Date();
  const pad = number => String(number).padStart(2, '0');
  dateInput.min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// O pedido de agendamento abre no WhatsApp com os detalhes para confirmação pelo motel.
const form = document.querySelector('#inquiry-form');
const status = document.querySelector('#form-status');
form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const date = String(data.get('date') || '');
  const time = String(data.get('time') || '');
  const stay = String(data.get('stay') || '');
  const notes = String(data.get('message') || '').trim();
  const [yearPart, month, day] = date.split('-');
  const datePtBr = `${day}/${month}/${yearPart}`;
  const message = [
    'Olá, Motel VIP! Gostaria de solicitar um agendamento.',
    `Nome: ${name}`,
    `Data pretendida: ${datePtBr}`,
    `Horário previsto: ${time}`,
    `Período desejado: ${stay}`,
    notes ? `Observações: ${notes}` : '',
    'Por favor, confirme a disponibilidade e a reserva.'
  ].filter(Boolean).join('\n');
  const url = `https://wa.me/${MOTEL_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  if (status) status.textContent = 'Pedido preparado. Revise e envie pelo WhatsApp; a reserva só fica confirmada após a resposta do motel.';
});

// Abre a foto ampliada e fecha com botão, Escape ou clique no fundo.
const lightbox = document.querySelector('.lightbox');
document.querySelectorAll('[data-gallery-open]').forEach(button => {
  button.addEventListener('click', () => lightbox?.showModal());
});
document.querySelector('.lightbox-close')?.addEventListener('click', () => lightbox?.close());
lightbox?.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});

// Mantém somente uma resposta da FAQ aberta por vez.
document.querySelectorAll('.faq-list details').forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      document.querySelectorAll('.faq-list details').forEach(other => {
        if (other !== item) other.open = false;
      });
    }
  });
});
