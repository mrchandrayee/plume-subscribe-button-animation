(() => {
  const form = document.querySelector('#subscribeForm');
  const input = document.querySelector('#email');
  const button = document.querySelector('#subscribe');
  const message = document.querySelector('#message');
  const plane = document.querySelector('.plume__plane');
  let finishTimer;

  function say(text, type = '') {
    message.textContent = text;
    message.className = 'message visible ' + type;
  }

  function reset() {
    clearTimeout(finishTimer);
    form.classList.remove('is-sending', 'is-flight', 'is-done', 'is-error');
    input.disabled = false;
    button.disabled = false;
    button.querySelector('.subscribe__words').innerHTML =
      '<span>Subscribe</span><span>Try again</span>';
    message.className = 'message';
    message.textContent = '';
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (form.classList.contains('is-done')) {
      reset();
      return;
    }
    const email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      form.classList.add('is-error');
      say('Please enter a valid email address.', 'error');
      input.focus();
      return;
    }

    form.classList.remove('is-error');
    form.classList.add('is-sending');
    input.disabled = true;
    button.disabled = true;
    say('Sending…');

    // The paper plane folds and flies out of the subscribe field.
    window.setTimeout(() => {
      form.classList.add('is-flight');
    }, 180);

    finishTimer = window.setTimeout(() => {
      form.classList.remove('is-sending', 'is-flight');
      form.classList.add('is-done');
      button.disabled = false;
      button.querySelector('.subscribe__words').innerHTML =
        '<span>Done</span><span>Try again</span>';
      say(`On its way to ${email}. Check your inbox.`);
    }, 1450);
  });

  input.addEventListener('input', () => {
    if (form.classList.contains('is-error')) {
      form.classList.remove('is-error');
      message.className = 'message';
    }
  });

  button.addEventListener('click', () => {
    if (form.classList.contains('is-done')) {
      reset();
      input.focus();
    }
  });

  // Clicking the field after completion resets it for another address.
  form.addEventListener('click', (event) => {
    if (form.classList.contains('is-done') && event.target === input) {
      reset();
    }
  });
})();