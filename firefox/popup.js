document.addEventListener('DOMContentLoaded', () => {
    const donateBtn = document.getElementById('donateButton');

    if (donateBtn) {
        donateBtn.addEventListener('click', () => {
            browser.tabs.create({ url: 'https://buymeacoffee.com/khushwnt' });
        });
    }
});
