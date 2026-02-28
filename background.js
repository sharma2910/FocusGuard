// =================== Stay Focused — Background Service Worker ===================

// Listen for navigation events and redirect blocked sites
chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  // Only act on main frame navigation (not iframes, etc.)
  if (details.frameId !== 0) return;

  chrome.storage.sync.get({ blockedSites: [], enabled: true }, (data) => {
    if (!data.enabled) return;

    try {
      const url = new URL(details.url);
      const hostname = url.hostname.replace(/^www\./, '');

      const isBlocked = data.blockedSites.some((site) => {
        const cleanSite = site.replace(/^www\./, '').toLowerCase();
        return hostname.toLowerCase() === cleanSite ||
               hostname.toLowerCase().endsWith('.' + cleanSite);
      });

      if (isBlocked) {
        const blockedUrl = chrome.runtime.getURL('blocked.html') +
          '?site=' + encodeURIComponent(url.hostname);
        chrome.tabs.update(details.tabId, { url: blockedUrl });
      }
    } catch (e) {
      // Ignore invalid URLs
    }
  });
});

// Set default state on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get({ blockedSites: [], enabled: true }, (data) => {
    // Only set defaults if nothing exists yet
    if (data.blockedSites.length === 0) {
      chrome.storage.sync.set({
        blockedSites: [],
        enabled: true
      });
    }
  });
});
