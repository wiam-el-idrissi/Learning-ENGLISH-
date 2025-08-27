document.addEventListener('DOMContentLoaded', function() {
    // Données de vocabulaire complètes avec images et sons
    const vocabularyData = {
        basics: {
            name: "Bases de l'anglais",
            description: "Vocabulaire essentiel pour commencer",
            words: [
                { 
                    english: "Hello", 
                    french: "Bonjour", 
                    example: "Hello, how are you?", 
                    category: "basics",
                    image: "images/hello.jpg",
                    audio: "audio/hello.mp3"
                },
                { 
                    english: "Goodbye", 
                    french: "Au revoir", 
                    example: "Goodbye, see you tomorrow!", 
                    category: "basics",
                    image: "images/goodbye.jpg",
                    audio: "audio/goodbye.mp3"
                },
                { 
                    english: "Thank you", 
                    french: "Merci", 
                    example: "Thank you for your help.", 
                    category: "basics",
                    image: "images/thankyou.jpg",
                    audio: "audio/thankyou.mp3"
                },
                { 
                    english: "Please", 
                    french: "S'il vous plaît", 
                    example: "Please pass me the salt.", 
                    category: "basics",
                    image: "images/please.jpg",
                    audio: "audio/please.mp3"
                },
                { 
                    english: "Sorry", 
                    french: "Désolé", 
                    example: "I'm sorry for being late.", 
                    category: "basics",
                    image: "images/sorry.jpg",
                    audio: "audio/sorry.mp3"
                },
                { 
                    english: "Yes", 
                    french: "Oui", 
                    example: "Yes, I understand.", 
                    category: "basics",
                    image: "images/yes.jpg",
                    audio: "audio/yes.mp3"
                },
                { 
                    english: "No", 
                    french: "Non", 
                    example: "No, thank you.", 
                    category: "basics",
                    image: "images/no.jpg",
                    audio: "audio/no.mp3"
                },
                { 
                    english: "Excuse me", 
                    french: "Excusez-moi", 
                    example: "Excuse me, where is the bathroom?", 
                    category: "basics",
                    image: "images/excuseme.jpg",
                    audio: "audio/excuseme.mp3"
                }
            ]
        },
        food: {
            name: "Nourriture",
            description: "Vocabulaire alimentaire de base",
            words: [
                { 
                    english: "Apple", 
                    french: "Pomme", 
                    example: "I eat an apple every morning.", 
                    category: "food",
                    image: "images/apple.jpg",
                    audio: "audio/apple.mp3"
                },
                { 
                    english: "Bread", 
                    french: "Pain", 
                    example: "Could you pass me the bread?", 
                    category: "food",
                    image: "images/bread.jpg",
                    audio: "audio/bread.mp3"
                },
                { 
                    english: "Water", 
                    french: "Eau", 
                    example: "I drink water every day.", 
                    category: "food",
                    image: "images/water.jpg",
                    audio: "audio/water.mp3"
                },
                { 
                    english: "Coffee", 
                    french: "Café", 
                    example: "I drink coffee in the morning.", 
                    category: "food",
                    image: "images/coffee.jpg",
                    audio: "audio/coffee.mp3"
                },
                { 
                    english: "Meal", 
                    french: "Repas", 
                    example: "We have three meals a day.", 
                    category: "food",
                    image: "images/meal.jpg",
                    audio: "audio/meal.mp3"
                },
                { 
                    english: "Restaurant", 
                    french: "Restaurant", 
                    example: "Let's go to the restaurant.", 
                    category: "food",
                    image: "images/restaurant.jpg",
                    audio: "audio/restaurant.mp3"
                },
                { 
                    english: "Menu", 
                    french: "Menu", 
                    example: "Can I see the menu?", 
                    category: "food",
                    image: "images/menu.jpg",
                    audio: "audio/menu.mp3"
                },
                { 
                    english: "Breakfast", 
                    french: "Petit-déjeuner", 
                    example: "Breakfast is important.", 
                    category: "food",
                    image: "images/breakfast.jpg",
                    audio: "audio/breakfast.mp3"
                }
            ]
        },
        travel: {
            name: "Voyage",
            description: "Vocabulaire pour les voyages",
            words: [
                { 
                    english: "Airport", 
                    french: "Aéroport", 
                    example: "We're going to the airport.", 
                    category: "travel",
                    image: "images/airport.jpg",
                    audio: "audio/airport.mp3"
                },
                { 
                    english: "Hotel", 
                    french: "Hôtel", 
                    example: "Our hotel is downtown.", 
                    category: "travel",
                    image: "images/hotel.jpg",
                    audio: "audio/hotel.mp3"
                },
                { 
                    english: "Passport", 
                    french: "Passeport", 
                    example: "Don't forget your passport!", 
                    category: "travel",
                    image: "images/passport.jpg",
                    audio: "audio/passport.mp3"
                },
                { 
                    english: "Taxi", 
                    french: "Taxi", 
                    example: "Let's take a taxi.", 
                    category: "travel",
                    image: "images/taxi.jpg",
                    audio: "audio/taxi.mp3"
                },
                { 
                    english: "Map", 
                    french: "Plan", 
                    example: "I need a map of the city.", 
                    category: "travel",
                    image: "images/map.jpg",
                    audio: "audio/map.mp3"
                },
                { 
                    english: "Ticket", 
                    french: "Billet", 
                    example: "I bought my train ticket.", 
                    category: "travel",
                    image: "images/ticket.jpg",
                    audio: "audio/ticket.mp3"
                },
                { 
                    english: "Suitcase", 
                    french: "Valise", 
                    example: "My suitcase is heavy.", 
                    category: "travel",
                    image: "images/suitcase.jpg",
                    audio: "audio/suitcase.mp3"
                },
                { 
                    english: "Beach", 
                    french: "Plage", 
                    example: "We're going to the beach.", 
                    category: "travel",
                    image: "images/beach.jpg",
                    audio: "audio/beach.mp3"
                }
            ]
        }
    };

    // Éléments du DOM
    const categoryLinks = document.querySelectorAll('.category-nav a');
    const currentCategoryElement = document.getElementById('current-category');
    const categoryDescriptionElement = document.getElementById('category-description');
    const wordContainer = document.getElementById('word-container');
    const flashcardSection = document.querySelector('.flashcard-section');
    const flashcard = document.getElementById('flashcard');
    const flashcardWord = document.getElementById('flashcard-word');
    const flashcardTranslation = document.getElementById('flashcard-translation');
    const flashcardExample = document.getElementById('flashcard-example');
    const flashcardImage = document.getElementById('flashcard-image');
    const prevCardButton = document.getElementById('prev-card');
    const nextCardButton = document.getElementById('next-card');
    const closeFlashcardButton = document.getElementById('close-flashcard');
    const frontAudioBtn = document.getElementById('front-audio-btn');
    const backAudioBtn = document.getElementById('back-audio-btn');

    // Audio
    const audioPlayer = new Audio();
    
    // Variables d'état
    let currentCategory = 'basics';
    let currentWords = [];
    let currentCardIndex = 0;
    let currentAudio = '';

    // Initialisation
    loadCategory(currentCategory);

    // Gestionnaires d'événements
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            
            // Mettre à jour le lien actif
            categoryLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Charger la nouvelle catégorie
            loadCategory(category);
        });
    });

    // Flashcard events
    flashcard.addEventListener('click', function() {
        this.classList.toggle('flipped');
    });

    prevCardButton.addEventListener('click', showPreviousCard);
    nextCardButton.addEventListener('click', showNextCard);
    closeFlashcardButton.addEventListener('click', closeFlashcard);

    // Audio events
    frontAudioBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        playAudio(currentAudio, frontAudioBtn);
    });

    backAudioBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        playAudio(currentAudio, backAudioBtn);
    });

    // Navigation au clavier
    document.addEventListener('keydown', function(e) {
        if (flashcardSection.classList.contains('show')) {
            if (e.key === 'ArrowLeft') {
                showPreviousCard();
            } else if (e.key === 'ArrowRight') {
                showNextCard();
            } else if (e.key === 'Escape') {
                closeFlashcard();
            } else if (e.key === ' ') {
                flashcard.classList.toggle('flipped');
                e.preventDefault();
            }
        }
    });

    // Fonctions principales
    function loadCategory(category) {
        currentCategory = category;
        const categoryData = vocabularyData[category];
        
        // Mettre à jour les informations de la catégorie
        currentCategoryElement.textContent = categoryData.name;
        categoryDescriptionElement.textContent = categoryData.description;
        
        // Mettre à jour les mots
        currentWords = categoryData.words;
        renderWords(currentWords);
    }

    function renderWords(words) {
        wordContainer.innerHTML = '';
        
        words.forEach((word, index) => {
            const wordCard = document.createElement('div');
            wordCard.className = 'word-card';
            wordCard.innerHTML = `
                <span class="word-category">${word.category}</span>
                <img src="${word.image}" alt="${word.english}" class="word-image" onerror="this.src='images/default.jpg'">
                <h3>${word.english}</h3>
                <p class="word-translation">${word.french}</p>
                <p class="word-example">${word.example}</p>
                <button class="audio-btn word-audio-btn" data-audio="${word.audio}">
                    <i class="fas fa-volume-up"></i> Écouter
                </button>
            `;
            
            wordCard.addEventListener('click', () => openFlashcard(index));
            wordContainer.appendChild(wordCard);
        });

        // Gestion des boutons audio sur les cartes
        document.querySelectorAll('.word-audio-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const audioUrl = this.getAttribute('data-audio');
                playAudio(audioUrl, this);
            });
        });
    }

    function openFlashcard(index) {
        currentCardIndex = index;
        updateFlashcard();
        flashcardSection.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeFlashcard() {
        flashcardSection.classList.remove('show');
        document.body.style.overflow = 'auto';
        flashcard.classList.remove('flipped');
    }

    function updateFlashcard() {
        const word = currentWords[currentCardIndex];
        flashcardWord.textContent = word.english;
        flashcardTranslation.textContent = word.french;
        flashcardExample.textContent = word.example;
        flashcardImage.src = word.image;
        flashcardImage.alt = word.english;
        currentAudio = word.audio;
        
        // Mettre à jour la catégorie dans la flashcard
        const categoryElement = document.querySelector('.flashcard-category');
        categoryElement.textContent = vocabularyData[word.category].name;
    }

    function showPreviousCard() {
        if (flashcard.classList.contains('flipped')) {
            flashcard.classList.remove('flipped');
        }
        
        currentCardIndex = (currentCardIndex - 1 + currentWords.length) % currentWords.length;
        updateFlashcard();
    }

    function showNextCard() {
        if (flashcard.classList.contains('flipped')) {
            flashcard.classList.remove('flipped');
        }
        
        currentCardIndex = (currentCardIndex + 1) % currentWords.length;
        updateFlashcard();
    }

    function playAudio(audioUrl, buttonElement) {
        // Arrêter l'audio en cours
        audioPlayer.pause();
        
        // Retirer toutes les animations en cours
        document.querySelectorAll('.audio-btn').forEach(btn => {
            btn.classList.remove('playing');
        });
        
        // Configurer le nouvel audio
        audioPlayer.src = audioUrl;
        
        // Ajouter l'animation au bouton
        if (buttonElement) {
            buttonElement.classList.add('playing');
        }
        
        // Jouer l'audio
        audioPlayer.play().catch(error => {
            console.error("Erreur de lecture audio:", error);
            if (buttonElement) {
                buttonElement.classList.remove('playing');
            }
            
            // Fallback pour les navigateurs mobiles
            if (error.name === 'NotAllowedError') {
                alert("Veuillez interagir avec la page pour activer l'audio. Cliquez n'importe où puis réessayez.");
            }
        });
        
        // Retirer l'animation quand l'audio se termine
        audioPlayer.onended = function() {
            if (buttonElement) {
                buttonElement.classList.remove('playing');
            }
        };
    }

    // Gestion des erreurs d'image
    document.addEventListener('error', function(e) {
        if (e.target.tagName.toLowerCase() === 'img') {
            e.target.src = 'images/default.jpg';
        }
    }, true);
});