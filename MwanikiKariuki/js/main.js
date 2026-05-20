// 1. Mobile hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// 2. Active nav link highlighting based on current page
(function setActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

// 3. Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 90;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// 4. Navbar shadow on scroll
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// 5. Contact form validation
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('[name="name"]');
    const email = this.querySelector('[name="email"]');
    const message = this.querySelector('[name="message"]');
    const successMsg = document.getElementById('form-success');

    let valid = true;

    [name, email, message].forEach(field => {
      if (field) {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#dc3545';
          valid = false;
        }
      }
    });

    if (email && email.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        email.style.borderColor = '#dc3545';
        valid = false;
      }
    }

    if (valid && successMsg) {
      successMsg.classList.add('show');
      contactForm.reset();
      setTimeout(() => successMsg.classList.remove('show'), 6000);
    }
  });
}

// 6. Practice area cards hover animation (handled in CSS, enhanced via JS if needed)
document.querySelectorAll('.practice-card, .investor-card').forEach(card => {
  card.addEventListener('mouseenter', () => card.style.transition = 'all 0.2s ease');
});

// 7. Scroll reveal via IntersectionObserver
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
})();

// 8. Chatbot widget for firm Q&A and email escalation
(function initChatbot() {
  const chatData = [
    {
      questions: ['practice areas', 'services', 'areas of practice', 'practice area'],
      answer: 'Conveyancing & Property, Corporate & Commercial Law, Litigation (Tribunals to Supreme Court), Arbitration & ADR, Intellectual Property, Family Law & Succession, Employment & Industrial Relations, Personal Injuries & Insurance, Environmental & Planning Law, and Tax & Revenue Practice.'
    },
    {
      questions: ['office', 'location', 'address'],
      answer: 'Golf View Office Suites, 7th Floor, Suite A7(i), Wambui Road, next to Muthaiga Primary School, Nairobi, Kenya. The firm can also be reached at Shankardass House, 2nd Floor, Suite 204, Moi Avenue, Nairobi.'
    },
    {
      questions: ['contact', 'phone', 'call'],
      answer: 'Phone: +254 (020) 2358706. Mobile: +254 725 869 373, or email info@mwanikikariukiadvocates.com.'
    },
    {
      questions: ['team', 'lawyer', 'advocate', 'associate', 'partner'],
      answer: 'The team is led by Mwaniki Kariuki (Founder & Managing Partner, admitted 2008, LLB University of Nairobi), joined by Caroline Thuo (Senior Associate, LLM International Trade & Investment Law, former partner at Hamilton Harrison & Mathews).'
    },
    {
      questions: ['admission', 'high court', 'law school', 'llb'],
      answer: 'Our advocates are admitted to the High Court of Kenya and hold law degrees from Kenyan universities, plus diplomas from the Kenya School of Law.'
    },
    {
      questions: ['appointment', 'consultation', 'meeting'],
      answer: 'Call +254 (020) 2358706 or mobile +254 725 869 373, or visit the Contact page on the website to send a message directly to the firm. Walk-in consultations are welcome during office hours at our Nairobi offices.'
    }
  ];

  const widget = document.createElement('div');
  widget.className = 'chat-widget';
  widget.innerHTML = `
    <button type="button" class="chat-toggle" aria-label="Open chat">💬 Chat</button>
    <div class="chat-panel" role="dialog" aria-label="Firm support chat">
      <div class="chat-header">
        <h4>Ask about Mwaniki Kariuki &amp; Co.</h4>
        <button type="button" class="chat-close" aria-label="Close chat">✕</button>
      </div>
      <div class="chat-messages"></div>
      <div class="chat-suggestions" aria-label="Suggested questions">
        <button type="button" class="chat-suggestion">What practice areas does the firm cover?</button>
        <button type="button" class="chat-suggestion">Where is the firm located?</button>
        <button type="button" class="chat-suggestion">How can I book a consultation?</button>
        <button type="button" class="chat-suggestion">What is the firm’s contact email and phone?</button>
        <button type="button" class="chat-suggestion">Who is on the team?</button>
      </div>
      <div class="chat-input-bar">
        <input type="text" class="chat-input" placeholder="Ask a question..." aria-label="Chat question input">
        <button type="button" class="chat-send">Send</button>
      </div>
    </div>
  `;

  document.body.appendChild(widget);

  const toggle = widget.querySelector('.chat-toggle');
  const panel = widget.querySelector('.chat-panel');
  const closeBtn = widget.querySelector('.chat-close');
  const messages = widget.querySelector('.chat-messages');
  const input = widget.querySelector('.chat-input');
  const send = widget.querySelector('.chat-send');
  const suggestionButtons = widget.querySelectorAll('.chat-suggestion');

  const addMessage = (text, type = 'bot') => {
    const msg = document.createElement('div');
    msg.className = `chat-message ${type}`;
    msg.innerHTML = text;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  };

  const getAnswer = (question) => {
    const normalized = question.toLowerCase();
    for (const item of chatData) {
      if (item.questions.some(keyword => normalized.includes(keyword))) {
        return item.answer;
      }
    }
    return null;
  };

  const askQuestion = (question) => {
    addMessage(question, 'user');
    const answer = getAnswer(question);
    if (answer) {
      setTimeout(() => addMessage(answer, 'bot'), 300);
    } else {
      setTimeout(() => {
        addMessage('I am here to answer questions about the firm. For additional or detailed inquiries, please email <a href="mailto:info@mwanikikariukiadvocates.com">info@mwanikikariukiadvocates.com</a>.', 'bot');
      }, 300);
    }
    input.value = '';
    input.focus();
  };

  suggestionButtons.forEach(button => {
    button.addEventListener('click', () => askQuestion(button.textContent));
  });

  const submitMessage = () => {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    const answer = getAnswer(text);
    if (answer) {
      setTimeout(() => addMessage(answer, 'bot'), 300);
    } else {
      setTimeout(() => {
        addMessage('I am here to answer questions about the firm. For additional or detailed inquiries, please email <a href="mailto:info@mwanikikariukiadvocates.com">info@mwanikikariukiadvocates.com</a>.', 'bot');
      }, 300);
    }
    input.value = '';
    input.focus();
  };

  toggle.addEventListener('click', () => {
    const isOpen = panel.classList.toggle('open');
    if (isOpen && !messages.children.length) {
      addMessage('Hello! I can answer questions about Mwaniki Kariuki &amp; Co. Advocates. What would you like to know?', 'bot');
    }
    if (isOpen) input.focus();
  });

  closeBtn.addEventListener('click', () => panel.classList.remove('open'));
  send.addEventListener('click', submitMessage);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') submitMessage();
  });
})();
