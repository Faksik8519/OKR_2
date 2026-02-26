let unique = [];
document.addEventListener('keydown', e => {
    if (!unique.includes(e.key)) {
        unique.push(e.key);
        out.innerText = unique.join('');
    }
});