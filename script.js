document.addEventListener('DOMContentLoaded', () => {
    
    const input = document.querySelector('#input')
    const translateBtn = document.querySelector('#translateBtn')
    const output = document.querySelector('#output')

    async function translateText() {
        const text = document.querySelector('textarea').value
        const safeText = encodeURIComponent(text)
        const email = 'marjanauk731@gmail.com'
        const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`

        const response = await fetch(url);

        if (response.ok) {
            const data = await response.json();
            output.textContent = data.responseData.translatedText;
        } else {
            output.textContent = 'Сталася помилка';
        }
    }

    translateBtn.addEventListener('click', translateText)
    
})