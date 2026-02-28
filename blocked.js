// =================== Motivational Quotes ===================
const quotes = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn" },
  { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Anonymous" },
  { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin" },
  { text: "The pain you feel today will be the strength you feel tomorrow.", author: "Arnold Schwarzenegger" },
  { text: "Small daily improvements over time lead to stunning results.", author: "Robin Sharma" },
  { text: "What you do today can improve all your tomorrows.", author: "Ralph Marston" },
  { text: "Great things never come from comfort zones.", author: "Anonymous" },
  { text: "Dream big. Start small. Act now.", author: "Robin Sharma" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "Motivation is what gets you started. Habit is what keeps you going.", author: "Jim Rohn" },
];

function init() {
  const quoteText = document.getElementById('quoteText');
  const quoteAuthor = document.getElementById('quoteAuthor');
  const goBackBtn = document.getElementById('goBackBtn');

  // Pick a random quote on page load
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex].text;
  quoteAuthor.textContent = quotes[randomIndex].author;

  // Show which site was blocked
  const params = new URLSearchParams(window.location.search);
  const blockedSite = params.get('site');
  if (blockedSite) {
    document.getElementById('blockedSiteName').textContent = blockedSite + ' is blocked';
  }

  // Go back button — close tab in extension context
  goBackBtn.addEventListener('click', () => {
    if (window.history.length > 2) {
      window.history.back();
    } else {
      window.close();
    }
  });

  // =================== Clock ===================
  function updateClock() {
    const now = new Date();
    const options = { hour: '2-digit', minute: '2-digit', hour12: true };
    const timeEl = document.getElementById('currentTime');
    if (timeEl) {
      timeEl.textContent = now.toLocaleTimeString([], options);
    }
  }

  updateClock();
  setInterval(updateClock, 1000);

  // =================== Year Progress Grid ===================
  (function renderYearGrid() {
    const now = new Date();
    const year = now.getFullYear();
    const startOfYear = new Date(year, 0, 1);
    const endOfYear = new Date(year, 11, 31);
    const totalDays = Math.round((endOfYear - startOfYear) / (1000 * 60 * 60 * 24)) + 1;
    const dayOfYear = Math.floor((now - startOfYear) / (1000 * 60 * 60 * 24)) + 1;
    const percent = ((dayOfYear / totalDays) * 100).toFixed(1);

    const dayCountEl = document.getElementById('yearDayCount');
    const percentEl = document.getElementById('yearPercent');
    const progressBarEl = document.getElementById('yearProgressBar');
    const gridEl = document.getElementById('yearGrid');

    if (dayCountEl) dayCountEl.textContent = `${dayOfYear} of ${totalDays} days`;
    if (percentEl) percentEl.textContent = `${percent}%`;
    if (progressBarEl) progressBarEl.style.width = `${percent}%`;

    if (gridEl) {
      const fragment = document.createDocumentFragment();
      for (let d = 1; d <= totalDays; d++) {
        const cell = document.createElement('div');
        cell.classList.add('year-cell');

        if (d < dayOfYear) {
          cell.classList.add('year-cell--past');
          cell.style.animationDelay = `${(d * 2) % 400}ms`;
        } else if (d === dayOfYear) {
          cell.classList.add('year-cell--today');
        } else {
          cell.classList.add('year-cell--future');
        }

        cell.title = `Day ${d} of ${totalDays}`;
        fragment.appendChild(cell);
      }
      gridEl.appendChild(fragment);
    }
  })();
}

document.addEventListener('DOMContentLoaded', init);
