const api = typeof browser !== 'undefined' ? browser : chrome;
const DONATE_URL = 'https://buymeacoffee.com/khushwnt';

async function applyInstallCopy() {
    try {
        const { installReason } = await api.storage.local.get('installReason');
        if (installReason === 'install') {
            document.getElementById('statusLabel').textContent = 'Installed';
            document.getElementById('askTitle').textContent = "You're all set";
            document.getElementById('askDetail').textContent =
                "FlixBypass is active. Netflix's household check won't interrupt your streaming.";
        }
    } finally {
        document.body.classList.remove('loading');
    }
}

async function closeThisTab() {
    const tab = await api.tabs.getCurrent();
    if (tab) {
        api.tabs.remove(tab.id);
    } else {
        window.close();
    }
}

document.getElementById('coffeeBtn').addEventListener('click', async () => {
    await api.tabs.create({ url: DONATE_URL });
    closeThisTab();
});

document.getElementById('declineBtn').addEventListener('click', () => {
    document.getElementById('askView').hidden = true;
    document.getElementById('thanksView').hidden = false;
});

document.getElementById('closeBtn').addEventListener('click', closeThisTab);

applyInstallCopy();
