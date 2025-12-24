// Available words for selection
const availableWords = [
    'freedom', 'love', 'truth', 'peace', 'awareness',
    'clarity', 'presence', 'silence', 'compassion', 'wonder',
    'beauty', 'courage', 'wisdom', 'transformation', 'light'
];

// Wisdom combinations - inspired by Krishnamurti, Rumi, Alan Watts, etc.
const wisdomDatabase = {
    // Reflections based on word combinations
    reflections: {
        freedom: "You seek freedom, yet perhaps freedom lies not in escape, but in understanding what binds you.",
        love: "In seeking love, have you noticed how the very act of seeking creates distance from it?",
        truth: "Truth is not a conclusion to be reached, but a mirror that reflects what is, without distortion.",
        peace: "Peace is not found in the absence of conflict, but in the complete understanding of it.",
        awareness: "Awareness is the silent observer, the light that illuminates without choosing what to see.",
        clarity: "Clarity comes not from accumulating answers, but from the dissolution of confusion.",
        presence: "To be fully present is to die to the past and future, and discover the eternal now.",
        silence: "In silence, the mind becomes still, and in that stillness, truth whispers.",
        compassion: "True compassion arises not from duty or morality, but from the understanding of our shared humanity.",
        wonder: "Wonder is the beginning of wisdom, the childlike marvel at the mystery of existence.",
        beauty: "Beauty is not merely in form, but in the perception of wholeness, of unity in all things.",
        courage: "Courage is not the absence of fear, but the willingness to face the unknown without resistance.",
        wisdom: "Wisdom cannot be taught or accumulated; it flowers in the soil of self-knowledge.",
        transformation: "Real transformation is not gradual; it happens in the flash of understanding.",
        light: "The light you seek is not separate from you; you are that light, seeking itself."
    },

    // Wisdom quotes from various sources
    wisdoms: [
        {
            text: "The ability to observe without evaluating is the highest form of intelligence.",
            author: "J. Krishnamurti"
        },
        {
            text: "You are not a drop in the ocean. You are the entire ocean in a drop.",
            author: "Rumi"
        },
        {
            text: "The only way to make sense out of change is to plunge into it, move with it, and join the dance.",
            author: "Alan Watts"
        },
        {
            text: "What you are the world is. And without your transformation, there can be no transformation of the world.",
            author: "J. Krishnamurti"
        },
        {
            text: "Let yourself be silently drawn by the strange pull of what you really love. It will not lead you astray.",
            author: "Rumi"
        },
        {
            text: "The meaning of life is just to be alive. It is so plain and so obvious and so simple.",
            author: "Alan Watts"
        },
        {
            text: "Freedom from the desire for an answer is essential to the understanding of a problem.",
            author: "J. Krishnamurti"
        },
        {
            text: "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.",
            author: "Rumi"
        },
        {
            text: "Muddy water is best cleared by leaving it alone.",
            author: "Alan Watts"
        },
        {
            text: "The flower of love is not cultivated; it comes into being naturally, effortlessly.",
            author: "J. Krishnamurti"
        },
        {
            text: "Raise your words, not your voice. It is rain that grows flowers, not thunder.",
            author: "Rumi"
        },
        {
            text: "We cannot be more sensitive to pleasure without being more sensitive to pain.",
            author: "Alan Watts"
        },
        {
            text: "In oneself lies the whole world, and if you know how to look and learn, the door is there.",
            author: "J. Krishnamurti"
        },
        {
            text: "The wound is the place where the Light enters you.",
            author: "Rumi"
        },
        {
            text: "Man suffers only because he takes seriously what the gods made for fun.",
            author: "Alan Watts"
        },
        {
            text: "Silence is not the absence of sound, but the absence of self.",
            author: "J. Krishnamurti"
        },
        {
            text: "Stop acting so small. You are the universe in ecstatic motion.",
            author: "Rumi"
        },
        {
            text: "Things are as they are. Looking out into the universe at night, we make no comparisons between right and wrong stars, nor between well and badly arranged constellations.",
            author: "Alan Watts"
        },
        {
            text: "When you call yourself an Indian or a Muslim or a Christian or a European, you are being violent. Do you see why it is violent? Because you are separating yourself from the rest of mankind.",
            author: "J. Krishnamurti"
        },
        {
            text: "Ignore those that make you fearful and sad, that degrade you back towards disease and death.",
            author: "Rumi"
        },
        {
            text: "To have faith is to trust yourself to the water. When you swim you don't grab hold of the water, because if you do you will sink and drown. Instead you relax, and float.",
            author: "Alan Watts"
        },
        {
            text: "The constant assertion of belief is an indication of fear.",
            author: "J. Krishnamurti"
        },
        {
            text: "Don't grieve. Anything you lose comes round in another form.",
            author: "Rumi"
        },
        {
            text: "You are under no obligation to be the same person you were 5 minutes ago.",
            author: "Alan Watts"
        },
        {
            text: "It is no measure of health to be well adjusted to a profoundly sick society.",
            author: "J. Krishnamurti"
        },
        {
            text: "The garden of the world has no limits, except in your mind.",
            author: "Rumi"
        },
        {
            text: "Trying to define yourself is like trying to bite your own teeth.",
            author: "Alan Watts"
        },
        {
            text: "Truth is a pathless land.",
            author: "J. Krishnamurti"
        },
        {
            text: "Goodbyes are only for those who love with their eyes. Because for those who love with heart and soul there is no such thing as separation.",
            author: "Rumi"
        },
        {
            text: "The more a thing tends to be permanent, the more it tends to be lifeless.",
            author: "Alan Watts"
        },
        {
            text: "When you are listening to somebody, completely, attentively, then you are listening not only to the words, but also to the feeling of what is being conveyed.",
            author: "J. Krishnamurti"
        },
        {
            text: "Be like a tree and let the dead leaves drop.",
            author: "Rumi"
        },
        {
            text: "The only Zen you find on the tops of mountains is the Zen you bring up there.",
            author: "Alan Watts"
        },
        {
            text: "The moment you have in your heart this extraordinary thing called love and feel the depth, the delight, the ecstasy of it, you will discover that for you the world is transformed.",
            author: "J. Krishnamurti"
        },
        {
            text: "Why do you stay in prison when the door is so wide open?",
            author: "Rumi"
        },
        {
            text: "No valid plans for the future can be made by those who have no capacity for living now.",
            author: "Alan Watts"
        },
        {
            text: "The ending of sorrow is the beginning of wisdom.",
            author: "J. Krishnamurti"
        },
        {
            text: "What hurts you, blesses you. Darkness is your candle.",
            author: "Rumi"
        },
        {
            text: "This is the real secret of life — to be completely engaged with what you are doing in the here and now. And instead of calling it work, realize it is play.",
            author: "Alan Watts"
        },
        {
            text: "The primary cause of unhappiness is never the situation but your thoughts about it.",
            author: "Eckhart Tolle"
        },
        {
            text: "Sell your cleverness and buy bewilderment.",
            author: "Rumi"
        },
        {
            text: "The menu is not the meal.",
            author: "Alan Watts"
        },
        {
            text: "Thought is so cunning, so clever, that it distorts everything for its own convenience.",
            author: "J. Krishnamurti"
        },
        {
            text: "I want to sing like the birds sing, not worrying about who hears or what they think.",
            author: "Rumi"
        },
        {
            text: "Zen does not confuse spirituality with thinking about God while one is peeling potatoes. Zen spirituality is just to peel the potatoes.",
            author: "Alan Watts"
        },
        {
            text: "The ability to be alone is the condition for the ability to love.",
            author: "Erich Fromm"
        },
        {
            text: "Respond to every call that excites your spirit.",
            author: "Rumi"
        },
        {
            text: "Life exists only at this very moment, and in this moment it is infinite and eternal. For the present moment is infinitely small; before we can measure it, it has gone.",
            author: "Alan Watts"
        },
        {
            text: "The beginning of freedom is the realization that you are not the thinker.",
            author: "Eckhart Tolle"
        },
        {
            text: "Out beyond ideas of wrongdoing and rightdoing there is a field. I'll meet you there.",
            author: "Rumi"
        },
        {
            text: "The privilege of a lifetime is to become who you truly are.",
            author: "Carl Jung"
        },
        {
            text: "Your task is not to seek for love, but merely to seek and find all the barriers within yourself that you have built against it.",
            author: "Rumi"
        },
        {
            text: "Realize deeply that the present moment is all you ever have.",
            author: "Eckhart Tolle"
        },
        {
            text: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.",
            author: "Thich Nhat Hanh"
        },
        {
            text: "Nature does not hurry, yet everything is accomplished.",
            author: "Lao Tzu"
        },
        {
            text: "You have power over your mind - not outside events. Realize this, and you will find strength.",
            author: "Marcus Aurelius"
        },
        {
            text: "We are here to awaken from the illusion of our separateness.",
            author: "Thich Nhat Hanh"
        },
        {
            text: "Knowing yourself is the beginning of all wisdom.",
            author: "Aristotle"
        },
        {
            text: "The cave you fear to enter holds the treasure you seek.",
            author: "Joseph Campbell"
        },
        {
            text: "Between stimulus and response there is a space. In that space is our power to choose our response.",
            author: "Viktor Frankl"
        },
        {
            text: "Be empty of worrying. Think of who created thought.",
            author: "Rumi"
        },
        {
            text: "The obstacle is the path.",
            author: "Zen Proverb"
        },
        {
            text: "Everything that irritates us about others can lead us to an understanding of ourselves.",
            author: "Carl Jung"
        },
        {
            text: "Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.",
            author: "Buddha"
        },
        {
            text: "The soul always knows what to do to heal itself. The challenge is to silence the mind.",
            author: "Caroline Myss"
        },
        {
            text: "When I let go of what I am, I become what I might be.",
            author: "Lao Tzu"
        },
        {
            text: "The best way to take care of the future is to take care of the present moment.",
            author: "Thich Nhat Hanh"
        },
        {
            text: "One does not become enlightened by imagining figures of light, but by making the darkness conscious.",
            author: "Carl Jung"
        },
        {
            text: "You yourself, as much as anybody in the entire universe, deserve your love and affection.",
            author: "Buddha"
        },
        {
            text: "Simplicity is the ultimate sophistication.",
            author: "Leonardo da Vinci"
        },
        {
            text: "The quieter you become, the more you can hear.",
            author: "Ram Dass"
        },
        {
            text: "Your vision will become clear only when you can look into your own heart.",
            author: "Carl Jung"
        },
        {
            text: "Wherever you are, be there totally.",
            author: "Eckhart Tolle"
        },
        {
            text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
            author: "Ralph Waldo Emerson"
        },
        {
            text: "Peace comes from within. Do not seek it without.",
            author: "Buddha"
        },
        {
            text: "Mastering others is strength. Mastering yourself is true power.",
            author: "Lao Tzu"
        },
        {
            text: "The present moment is filled with joy and happiness. If you are attentive, you will see it.",
            author: "Thich Nhat Hanh"
        },
        {
            text: "The only way out is through.",
            author: "Robert Frost"
        },
        {
            text: "What we think, we become.",
            author: "Buddha"
        },
        {
            text: "Your own self-realization is the greatest service you can render the world.",
            author: "Ramana Maharshi"
        },
        {
            text: "To understand the immeasurable, the mind must be extraordinarily quiet, still.",
            author: "J. Krishnamurti"
        },
        {
            text: "The wound is where the light enters.",
            author: "Jalaluddin Rumi"
        },
        {
            text: "Suffering is not holding you. You are holding suffering.",
            author: "Buddha"
        },
        {
            text: "Drink your tea slowly and reverently, as if it is the axis on which the world earth revolves.",
            author: "Thich Nhat Hanh"
        },
        {
            text: "He who knows others is wise; he who knows himself is enlightened.",
            author: "Lao Tzu"
        },
        {
            text: "The best fighter is never angry.",
            author: "Lao Tzu"
        },
        {
            text: "To live is the rarest thing in the world. Most people exist, that is all.",
            author: "Oscar Wilde"
        },
        {
            text: "Awakening is not changing who you are, but discarding who you are not.",
            author: "Deepak Chopra"
        },
        {
            text: "Do everything with a mind that lets go.",
            author: "Ajahn Chah"
        },
        {
            text: "The future depends on what you do today.",
            author: "Mahatma Gandhi"
        },
        {
            text: "All that we are is the result of what we have thought.",
            author: "Buddha"
        },
        {
            text: "Be yourself; everyone else is already taken.",
            author: "Oscar Wilde"
        },
        {
            text: "In the end, only three things matter: how much you loved, how gently you lived, and how gracefully you let go.",
            author: "Buddha"
        },
        {
            text: "The meaning of life is to find your gift. The purpose of life is to give it away.",
            author: "Pablo Picasso"
        },
        {
            text: "We can never obtain peace in the outer world until we make peace with ourselves.",
            author: "Dalai Lama"
        },
        {
            text: "Let go or be dragged.",
            author: "Zen Proverb"
        },
        {
            text: "The unexamined life is not worth living.",
            author: "Socrates"
        },
        {
            text: "Your heart knows the way. Run in that direction.",
            author: "Rumi"
        },
        {
            text: "If you want others to be happy, practice compassion. If you want to be happy, practice compassion.",
            author: "Dalai Lama"
        }
    ],

    // Personalized wishes based on word combinations
    wishes: {
        default: "May you discover that what you seek has always been within you, waiting patiently for your recognition. May 2026 be the year you stop searching and start seeing.",

        // Thematic combinations
        freedom_love: "May you find that true freedom blooms in the garden of unconditional love, and that in loving without condition, you are finally free.",
        truth_awareness: "May you awaken to the truth that lives in each moment, and may your awareness become so clear that reality reveals itself without the veil of thought.",
        peace_silence: "May you discover the peace that exists in the depths of silence, where the noise of the world cannot reach, and where you rest in your own being.",
        compassion_presence: "May you be so present that compassion arises naturally, and may your presence be the gift you give to every being you encounter.",
        beauty_wonder: "May you never lose your sense of wonder, and may you find beauty not just in perfection, but in the raw, unfiltered truth of what is.",
        courage_transformation: "May you have the courage to die to who you were, so that who you truly are may be born anew.",
        wisdom_clarity: "May clarity dissolve your confusion, and may wisdom emerge not from knowledge, but from the profound understanding of yourself.",
        light_truth: "May you become a beacon of truth, and may your light illuminate not just your path, but the way for others lost in darkness.",
        love_compassion: "May your heart expand beyond the boundaries of the self, and may you love not with possession, but with the freedom that allows all things to be as they are.",
        freedom_presence: "May you be so free that you need nothing, want nothing, and in that freedom, find yourself completely present to the miracle of now.",
        awareness_silence: "May you rest in the silence between thoughts, and may your awareness be so vast that it embraces all without judgment.",
        peace_clarity: "May the turbulent waters of your mind become still, and in that clarity, may you find a peace that surpasses understanding.",
        wonder_light: "May you see the world with fresh eyes each day, and may the light of wonder illuminate even the most ordinary moments.",
        courage_freedom: "May you have the courage to be utterly free, not bound by the past or frightened by the future, but alive to this singular moment.",
        transformation_love: "May love transform you so completely that nothing of the old remains, and in that transformation, discover your true nature."
    }
};

// State management
let selectedWords = [];
let currentSlide = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    populateWordGrid();
    setupEventListeners();
});

function populateWordGrid() {
    const grid = document.getElementById('word-grid');
    grid.innerHTML = '';

    availableWords.forEach(word => {
        const wordElement = document.createElement('div');
        wordElement.className = 'word-option';
        wordElement.textContent = word;
        wordElement.dataset.word = word;

        wordElement.addEventListener('click', () => toggleWord(word, wordElement));
        grid.appendChild(wordElement);
    });
}

function toggleWord(word, element) {
    const index = selectedWords.indexOf(word);

    if (index > -1) {
        // Deselect word
        selectedWords.splice(index, 1);
        element.classList.remove('selected');
        createParticleBurst(element, '💫');
    } else {
        // Select word (max 3)
        if (selectedWords.length < 3) {
            selectedWords.push(word);
            element.classList.add('selected');
            createParticleBurst(element, '✨');
        }
    }

    updateSelectedDisplay();
    updateWordGridState();
    updateStartButton();
}

// Create particle burst effect
function createParticleBurst(element, emoji) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Create 8 particles
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = emoji;
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';

        const angle = (i / 8) * Math.PI * 2;
        const distance = 60 + Math.random() * 40;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        particle.style.animationDelay = (i * 0.05) + 's';

        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 800);
    }
}

function updateSelectedDisplay() {
    const tagsContainer = document.getElementById('word-tags');
    tagsContainer.innerHTML = '';

    selectedWords.forEach(word => {
        const tag = document.createElement('div');
        tag.className = 'selected-tag';
        tag.textContent = word;
        tagsContainer.appendChild(tag);
    });
}

function updateWordGridState() {
    const allOptions = document.querySelectorAll('.word-option');

    if (selectedWords.length === 3) {
        allOptions.forEach(option => {
            if (!option.classList.contains('selected')) {
                option.classList.add('disabled');
            }
        });
    } else {
        allOptions.forEach(option => {
            option.classList.remove('disabled');
        });
    }
}

function updateStartButton() {
    const startBtn = document.getElementById('start-btn');
    startBtn.disabled = selectedWords.length !== 3;
}

function setupEventListeners() {
    document.getElementById('start-btn').addEventListener('click', startJourney);
    document.getElementById('share-btn').addEventListener('click', shareWish);
    document.getElementById('restart-btn').addEventListener('click', restart);
}

function startJourney() {
    populateContent();
    showSlide(1);
    autoProgressSlides();
}

function populateContent() {
    // Slide 1: Reflection based on primary word
    const primaryWord = selectedWords[0];
    const reflection = wisdomDatabase.reflections[primaryWord] || wisdomDatabase.reflections.default;
    document.getElementById('reflection-text').textContent = reflection;

    // Slide 2: Random wisdom quote
    const randomWisdom = wisdomDatabase.wisdoms[Math.floor(Math.random() * wisdomDatabase.wisdoms.length)];
    document.getElementById('wisdom-text').textContent = randomWisdom.text;
    document.getElementById('wisdom-author').textContent = `— ${randomWisdom.author}`;

    // Slide 3: Personalized wish
    const wish = generateWish();
    document.getElementById('wish-text').textContent = wish;
}

function generateWish() {
    // Try to find a specific combination
    const sortedWords = [...selectedWords].sort();
    const combinations = [
        sortedWords.join('_'),
        `${sortedWords[0]}_${sortedWords[1]}`,
        `${sortedWords[0]}_${sortedWords[2]}`,
        `${sortedWords[1]}_${sortedWords[2]}`
    ];

    for (let combo of combinations) {
        if (wisdomDatabase.wishes[combo]) {
            return wisdomDatabase.wishes[combo];
        }
    }

    // Fallback to default
    return wisdomDatabase.wishes.default;
}

function showSlide(slideNumber) {
    const screens = document.querySelectorAll('.screen');

    if (currentSlide >= 0 && currentSlide < screens.length) {
        screens[currentSlide].classList.add('exit-left');
        screens[currentSlide].classList.remove('active');
    }

    setTimeout(() => {
        if (currentSlide >= 0 && currentSlide < screens.length) {
            screens[currentSlide].classList.remove('exit-left');
        }
        screens[slideNumber].classList.add('active');
        currentSlide = slideNumber;
    }, 100);
}

function autoProgressSlides() {
    const timings = [4000, 5000]; // Longer dwell times for contemplation
    let slideIndex = 1;

    timings.forEach((timing, index) => {
        setTimeout(() => {
            if (slideIndex < 3) {
                showSlide(slideIndex + 1);
                slideIndex++;
            }
        }, timing * (index + 1));
    });
}

async function shareWish() {
    const shareBtn = document.getElementById('share-btn');
    const originalText = shareBtn.textContent;
    shareBtn.textContent = 'CREATING IMAGE...';
    shareBtn.disabled = true;

    try {
        // Capture the wish card as an image
        const wishCard = document.querySelector('#slide-3 .wish-card');
        const canvas = await html2canvas(wishCard, {
            backgroundColor: '#0a5f5f',
            scale: 2, // Higher quality
            logging: false,
            useCORS: true
        });

        // Convert canvas to blob
        canvas.toBlob(async (blob) => {
            const wish = document.getElementById('wish-text').textContent;
            const wisdom = document.getElementById('wisdom-text').textContent;
            const author = document.getElementById('wisdom-author').textContent;

            // Format text for sharing
            const shareText = `✨ My 2026 Wish ✨

${selectedWords.join(' • ')}

${wish}

${wisdom}
${author}

#Wisdom2026 #NewYear`;

            // Try to share with image
            if (navigator.share && navigator.canShare) {
                const file = new File([blob], 'my-2026-wish.png', { type: 'image/png' });
                const shareData = {
                    title: 'My 2026 Wish',
                    text: shareText,
                    files: [file]
                };

                if (navigator.canShare(shareData)) {
                    try {
                        await navigator.share(shareData);
                        shareBtn.textContent = originalText;
                        shareBtn.disabled = false;
                        return;
                    } catch (err) {
                        // User cancelled or share failed, fall through to download
                    }
                }
            }

            // Fallback: Download image + copy text
            const url = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.download = 'my-2026-wish.png';
            link.href = url;
            link.click();

            // Also copy text to clipboard
            copyToClipboard(shareText);

            shareBtn.textContent = originalText;
            shareBtn.disabled = false;

            // Show notification
            showNotification('✓ Image downloaded & text copied!');
        }, 'image/png');

    } catch (error) {
        console.error('Error creating image:', error);
        shareBtn.textContent = originalText;
        shareBtn.disabled = false;
        showNotification('❌ Could not create image');
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Notification shown by caller if needed
    }).catch(err => {
        console.error('Could not copy text:', err);
    });
}

function restart() {
    selectedWords = [];
    currentSlide = 0;

    // Reset word grid
    document.querySelectorAll('.word-option').forEach(option => {
        option.classList.remove('selected', 'disabled');
    });

    // Clear selected display
    document.getElementById('word-tags').innerHTML = '';

    // Disable start button
    updateStartButton();

    // Return to input screen
    showSlide(0);
}
