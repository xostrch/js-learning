function showPrompt(html, callback){
    const container = document.getElementById('prompt-form-container');
    container.style.display = 'block';

    const message = document.getElementById('prompt-message');
    message.innerHTML = html;

    const form = document.getElementById('prompt-form');
    form.elements.text.value = ''; 
    form.elements.text.focus();

    form.onkeydown = function(event){
        if(event.key === 'Escape'){
                form.elements.cancel.onclick();
        }
    }

    form.onsubmit = function(event){
        event.preventDefault();
        const value = form.elements.text.value;
        container.style.display = 'none';
        callback(value);
    }

    form.elements.cancel.onclick = function(event){
        const value = null;
        container.style.display = 'none';
        callback(value);
    }
}

const showBtn = document.getElementById('showBtn');
showBtn.addEventListener('click', () => {
    showPrompt('Wpisz cos', function (value){
        alert(value);
    });
});