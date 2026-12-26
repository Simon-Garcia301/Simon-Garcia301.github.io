const assembly = document.querySelector('.assembly');
const image = assembly.querySelector('img');
const views = assembly.querySelectorAll('.views a');
const dialog = document.querySelector('.strain dialog');

function showView(link) {
    assembly.querySelector('[aria-current]').removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    image.src = link.href;
    image.alt = link.dataset.alt;
    assembly.querySelector('.callouts').hidden = link !== views[0];
}

for (const link of views) {
    link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        showView(link);
    });
}

document.querySelector('a[href="#ref-1"]').addEventListener('click', event => {
    event.preventDefault();
    showView(document.querySelector('#ref-1'));
    assembly.scrollIntoView({ block: 'nearest' });
});

assembly.querySelector('.expand').addEventListener('click', () => {
    dialog.querySelector('img').src = image.src;
    dialog.querySelector('img').alt = image.alt;
    dialog.querySelector('a').href = image.src;
    dialog.showModal();
});

dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
});
