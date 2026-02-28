// =================== Stay Focused — Popup Logic ===================

const siteInput = document.getElementById('siteInput');
const addBtn = document.getElementById('addBtn');
const sitesList = document.getElementById('sitesList');
const emptyState = document.getElementById('emptyState');
const siteCount = document.getElementById('siteCount');
const enabledToggle = document.getElementById('enabledToggle');
const popup = document.querySelector('.popup');

// Load state from storage
function loadState() {
  chrome.storage.sync.get({ blockedSites: [], enabled: true }, (data) => {
    enabledToggle.checked = data.enabled;
    popup.classList.toggle('disabled', !data.enabled);
    renderSites(data.blockedSites);
  });
}

// Render the list of blocked sites
function renderSites(sites) {
  // Clear existing items (keep empty state)
  sitesList.querySelectorAll('.site-item').forEach(el => el.remove());

  if (sites.length === 0) {
    emptyState.style.display = 'flex';
    siteCount.textContent = '0 sites blocked';
    return;
  }

  emptyState.style.display = 'none';
  siteCount.textContent = `${sites.length} site${sites.length !== 1 ? 's' : ''} blocked`;

  sites.forEach((site) => {
    const item = document.createElement('div');
    item.className = 'site-item';

    const favicon = document.createElement('div');
    favicon.className = 'site-favicon';
    const img = document.createElement('img');
    img.src = `https://www.google.com/s2/favicons?domain=${site}&sz=32`;
    img.alt = '';
    img.onerror = () => { img.style.display = 'none'; };
    favicon.appendChild(img);

    const domain = document.createElement('span');
    domain.className = 'site-domain';
    domain.textContent = site;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.title = `Unblock ${site}`;
    removeBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    removeBtn.addEventListener('click', () => removeSite(site));

    item.appendChild(favicon);
    item.appendChild(domain);
    item.appendChild(removeBtn);
    sitesList.appendChild(item);
  });
}

// Add a new site
function addSite() {
  let site = siteInput.value.trim().toLowerCase();
  if (!site) return;

  // Clean the input — remove protocol, www, trailing slashes, paths
  site = site.replace(/^https?:\/\//, '');
  site = site.replace(/^www\./, '');
  site = site.replace(/\/.*$/, '');

  if (!site || !site.includes('.')) {
    siteInput.style.borderColor = 'rgba(255, 101, 132, 0.5)';
    setTimeout(() => { siteInput.style.borderColor = ''; }, 1500);
    return;
  }

  chrome.storage.sync.get({ blockedSites: [] }, (data) => {
    const sites = data.blockedSites;

    // Check for duplicates
    if (sites.includes(site)) {
      siteInput.style.borderColor = 'rgba(255, 161, 22, 0.5)';
      setTimeout(() => { siteInput.style.borderColor = ''; }, 1500);
      return;
    }

    sites.push(site);
    sites.sort();

    chrome.storage.sync.set({ blockedSites: sites }, () => {
      siteInput.value = '';
      renderSites(sites);
    });
  });
}

// Remove a site
function removeSite(site) {
  chrome.storage.sync.get({ blockedSites: [] }, (data) => {
    const sites = data.blockedSites.filter(s => s !== site);
    chrome.storage.sync.set({ blockedSites: sites }, () => {
      renderSites(sites);
    });
  });
}

// Toggle enabled/disabled
enabledToggle.addEventListener('change', () => {
  const enabled = enabledToggle.checked;
  chrome.storage.sync.set({ enabled });
  popup.classList.toggle('disabled', !enabled);
});

// Event listeners
addBtn.addEventListener('click', addSite);

siteInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addSite();
});

// Initialize
loadState();
