const vocabulary = [
            { word: "Serendipity", translation: "Découverte heureuse par hasard", example: "Finding this café was pure serendipity!" },
            { word: "Ephemeral", translation: "Éphémère, temporaire", example: "The beauty of cherry blossoms is ephemeral." },
            { word: "Resilient", translation: "Résilient, qui rebondit", example: "She remained resilient despite the challenges." },
            { word: "Eloquent", translation: "Éloquent, qui s'exprime bien", example: "His eloquent speech moved the audience." },
            { word: "Ambiguous", translation: "Ambigu, pas clair", example: "The message was ambiguous and confusing." },
            { word: "Diligent", translation: "Diligent, assidu", example: "She is a diligent student who never misses class." },
            { word: "Inevitable", translation: "Inévitable", example: "Change is inevitable in life." },
            { word: "Profound", translation: "Profond, important", example: "The book had a profound impact on me." }
        ];

        let currentIndex = 0;

        function loadWord() {
            const current = vocabulary[currentIndex];
            document.getElementById('word').textContent = current.word;
            document.getElementById('translation').textContent = current.translation;
            document.getElementById('example').textContent = `Example: "${current.example}"`;
            document.getElementById('translation').classList.remove('show');
        }

        function toggleTranslation() {
            document.getElementById('translation').classList.toggle('show');
        }

        function nextWord() {
            currentIndex = (currentIndex + 1) % vocabulary.length;
            loadWord();
        }

   function handleSubmit(event) {
    event.preventDefault();
    alert('Thank you for your message! I will contact you very soon 😊');
    event.target.reset();
}

        loadWord();

 const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        const links = document.querySelectorAll('.nav-links a');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });