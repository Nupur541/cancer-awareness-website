// set copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// FORM HANDLING (client-side)
const form = document.getElementById('contact-form');
const nameEl = document.getElementById('name');
const emailEl = document.getElementById('email');
const messageEl = document.getElementById('message');

function showError(id, text){ document.getElementById(id).textContent = text; }
function clearErrors(){ showError('err-name',''); showError('err-email',''); showError('err-message',''); }

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();
  let ok = true;
  if(nameEl.value.trim().length < 2){ showError('err-name','Please enter your name.'); ok=false; }
  if(!/^\S+@\S+\.\S+$/.test(emailEl.value.trim())){ showError('err-email','Please enter a valid email.'); ok=false; }
  if(messageEl.value.trim().length < 10){ showError('err-message','Message must be at least 10 characters.'); ok=false; }

  if(!ok) return;
  // simulate success (no backend)
  document.getElementById('form-success').textContent = 'Message ready to send (demo only).';
  form.reset();
  setTimeout(()=> document.getElementById('form-success').textContent = '', 4000);
});

// QUOTES WIDGET (optional real-time quotes)
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote');
const autoCheckbox = document.getElementById('auto-refresh');
let quoteTimer = null;

async function fetchQuote(){
  try{
    // Using quotable.io - no auth required. Random quote endpoint.
    const res = await fetch('https://api.quotable.io/random');
    if(!res.ok) throw new Error('Quote fetch failed');
    const data = await res.json();
    quoteText.textContent = `“${data.content}”`;
    quoteAuthor.textContent = data.author ? `— ${data.author}` : '';
  }catch(err){
    quoteText.textContent = '"Could not fetch quote right now."';
    quoteAuthor.textContent = '';
  }
}

newQuoteBtn.addEventListener('click', fetchQuote);

autoCheckbox.addEventListener('change', () => {
  if(autoCheckbox.checked){
    fetchQuote();
    quoteTimer = setInterval(fetchQuote, 30000);
  } else {
    clearInterval(quoteTimer);
    quoteTimer = null;
  }
});

// initial load
fetchQuote();
