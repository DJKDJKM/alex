class AlexCatSimulator {
    constructor() {
        this.stats = {
            hunger: 70,
            happiness: 60,
            energy: 80
        };
        
        this.maxStats = 100;
        this.minStats = 0;
        this.mood = 'neutral';
        this.difficulty = 1;
        this.daysSurvived = 0;
        this.gameOver = false;
        this.sickChance = 0;
        this.isStressed = false;
        
        this.statusMessages = {
            idle: [
                "Alex is looking at you curiously...",
                "Alex is sitting peacefully.",
                "Alex's tail is twitching slightly.",
                "Alex seems content.",
                "Alex is watching something interesting."
            ],
            hungry: [
                "Alex is meowing desperately for food!",
                "Alex's stomach is rumbling loudly.",
                "Alex is looking longingly at the food bowl.",
                "Alex seems quite hungry and agitated."
            ],
            starving: [
                "⚠️ Alex is STARVING and weakening!",
                "⚠️ Alex can barely stand from hunger!",
                "⚠️ Alex is too weak to play or be happy!"
            ],
            happy: [
                "Alex is purring loudly!",
                "Alex looks very content and happy!",
                "Alex is rubbing against your leg.",
                "Alex's eyes are sparkling with joy!"
            ],
            tired: [
                "Alex is yawning sleepily.",
                "Alex's eyelids are getting heavy.",
                "Alex is looking for a cozy spot to nap.",
                "Alex seems ready for a nap."
            ],
            exhausted: [
                "⚠️ Alex is completely exhausted!",
                "⚠️ Alex can barely keep eyes open!",
                "⚠️ Alex desperately needs rest!"
            ],
            sleeping: [
                "Alex is sleeping peacefully... zzz",
                "Alex is having sweet dreams.",
                "Alex is curled up in a ball, fast asleep."
            ],
            eating: [
                "Alex is enjoying a delicious meal!",
                "Nom nom nom! Alex loves this food!",
                "Alex is eating happily."
            ],
            playing: [
                "Alex is having so much fun!",
                "Alex is pouncing and playing!",
                "Alex's eyes are bright with excitement!"
            ],
            depressed: [
                "😿 Alex seems very sad and depressed...",
                "😿 Alex is hiding and avoiding eye contact.",
                "😿 Alex's happiness is critically low!"
            ],
            sick: [
                "🤒 Alex is feeling unwell and lethargic.",
                "🤒 Alex is sneezing and seems sick.",
                "🤒 Alex needs extra care right now."
            ],
            angry: [
                "😾 Alex is hissing and seems angry!",
                "😾 Alex is stressed and irritable!",
                "😾 Alex won't let you pet right now."
            ],
            gameOver: [
                "💀 Alex has run away due to neglect...",
                "💀 Alex couldn't survive without proper care.",
                "💀 Alex was too unhappy and left home."
            ]
        };
        
        this.isAsleep = false;
        this.lastActivity = Date.now();
        
        this.initializeElements();
        this.bindEvents();
        this.updateDisplay();
        this.startStatusDecay();
        this.startRandomMessages();
    }
    
    initializeElements() {
        this.elements = {
            cat: document.getElementById('alex'),
            statusMessage: document.getElementById('statusMessage'),
            hungerBar: document.getElementById('hungerBar'),
            happinessBar: document.getElementById('happinessBar'),
            energyBar: document.getElementById('energyBar'),
            hungerValue: document.getElementById('hungerValue'),
            happinessValue: document.getElementById('happinessValue'),
            energyValue: document.getElementById('energyValue'),
            feedBtn: document.getElementById('feedBtn'),
            playBtn: document.getElementById('playBtn'),
            sleepBtn: document.getElementById('sleepBtn'),
            petBtn: document.getElementById('petBtn'),
            dayCounter: document.getElementById('dayCounter'),
            difficultyLevel: document.getElementById('difficultyLevel'),
            moodDisplay: document.getElementById('moodDisplay')
        };
    }
    
    bindEvents() {
        this.elements.feedBtn.addEventListener('click', () => this.feedAlex());
        this.elements.playBtn.addEventListener('click', () => this.playWithAlex());
        this.elements.sleepBtn.addEventListener('click', () => this.letAlexSleep());
        this.elements.petBtn.addEventListener('click', () => this.petAlex());
        this.elements.cat.addEventListener('click', () => this.petAlex());
    }
    
    feedAlex() {
        if (this.gameOver) {
            this.showMessage("Game Over! Alex has already left...");
            return;
        }
        
        if (this.isAsleep) {
            this.showMessage("Alex is sleeping and doesn't want to eat right now.");
            return;
        }
        
        if (this.stats.hunger >= 85) {
            this.showMessage("Alex is already full and doesn't want more food!");
            this.stats.happiness = Math.max(this.minStats, this.stats.happiness - 5);
            this.updateDisplay();
            return;
        }
        
        let hungerGain = Math.random() < 0.1 ? 15 : 25; // 10% chance of bad food
        if (hungerGain === 15) {
            this.showMessage("Alex didn't like that food much...");
            this.sickChance += 5;
        } else {
            this.showRandomMessage('eating');
        }
        
        this.stats.hunger = Math.min(this.maxStats, this.stats.hunger + hungerGain);
        this.stats.happiness = Math.min(this.maxStats, this.stats.happiness + (hungerGain === 15 ? 5 : 12));
        
        this.elements.cat.classList.add('eating');
        
        setTimeout(() => {
            this.elements.cat.classList.remove('eating');
        }, 1000);
        
        this.updateDisplay();
        this.lastActivity = Date.now();
    }
    
    playWithAlex() {
        if (this.gameOver) {
            this.showMessage("Game Over! Alex has already left...");
            return;
        }
        
        if (this.isAsleep) {
            this.showMessage("Shh! Alex is sleeping peacefully.");
            return;
        }
        
        if (this.stats.energy <= 25) {
            this.showMessage("Alex is too tired to play right now. Let Alex rest first!");
            this.stats.happiness = Math.max(this.minStats, this.stats.happiness - 3);
            this.updateDisplay();
            return;
        }
        
        if (this.stats.hunger <= 30) {
            this.showMessage("Alex is too hungry to focus on playing!");
            this.stats.happiness = Math.max(this.minStats, this.stats.happiness - 5);
            this.updateDisplay();
            return;
        }
        
        if (this.mood === 'angry') {
            this.showMessage("Alex is too stressed to play right now!");
            return;
        }
        
        let happinessGain = 20 + Math.floor(Math.random() * 10);
        let energyCost = 18 + Math.floor(Math.random() * 12);
        let hungerCost = 12 + Math.floor(Math.random() * 8);
        
        this.stats.happiness = Math.min(this.maxStats, this.stats.happiness + happinessGain);
        this.stats.energy = Math.max(this.minStats, this.stats.energy - energyCost);
        this.stats.hunger = Math.max(this.minStats, this.stats.hunger - hungerCost);
        
        this.elements.cat.classList.add('happy');
        this.showRandomMessage('playing');
        
        setTimeout(() => {
            this.elements.cat.classList.remove('happy');
        }, 1000);
        
        this.updateDisplay();
        this.lastActivity = Date.now();
    }
    
    letAlexSleep() {
        if (this.isAsleep) {
            this.wakeUpAlex();
            return;
        }
        
        this.isAsleep = true;
        this.elements.sleepBtn.textContent = '☀️ Wake Alex Up';
        this.elements.cat.classList.add('sleeping');
        this.showRandomMessage('sleeping');
        
        this.sleepInterval = setInterval(() => {
            this.stats.energy = Math.min(this.maxStats, this.stats.energy + 5);
            this.stats.happiness = Math.min(this.maxStats, this.stats.happiness + 2);
            this.updateDisplay();
        }, 2000);
        
        this.lastActivity = Date.now();
    }
    
    wakeUpAlex() {
        this.isAsleep = false;
        this.elements.sleepBtn.textContent = '😴 Let Alex Sleep';
        this.elements.cat.classList.remove('sleeping');
        this.showMessage("Alex stretches and wakes up refreshed!");
        
        if (this.sleepInterval) {
            clearInterval(this.sleepInterval);
        }
        
        this.updateDisplay();
        this.lastActivity = Date.now();
    }
    
    petAlex() {
        if (this.gameOver) {
            this.showMessage("Game Over! Alex has already left...");
            return;
        }
        
        if (this.isAsleep) {
            this.showMessage("Alex purrs softly in sleep...");
            this.stats.happiness = Math.min(this.maxStats, this.stats.happiness + 3);
            this.updateDisplay();
            return;
        }
        
        if (this.mood === 'angry') {
            this.showMessage("😾 Alex hisses and swats at you! Try again later.");
            this.stats.happiness = Math.max(this.minStats, this.stats.happiness - 8);
            this.updateDisplay();
            return;
        }
        
        let happinessGain = this.mood === 'sick' ? 8 : (12 + Math.floor(Math.random() * 8));
        
        if (this.mood === 'sick') {
            this.showMessage("Alex appreciates the comfort but is still feeling unwell.");
            this.sickChance = Math.max(0, this.sickChance - 3);
        } else {
            this.showRandomMessage('happy');
        }
        
        this.stats.happiness = Math.min(this.maxStats, this.stats.happiness + happinessGain);
        
        this.elements.cat.classList.add('happy');
        
        setTimeout(() => {
            this.elements.cat.classList.remove('happy');
        }, 800);
        
        this.updateDisplay();
        this.lastActivity = Date.now();
    }
    
    showMessage(message) {
        this.elements.statusMessage.textContent = message;
    }
    
    showRandomMessage(category) {
        const messages = this.statusMessages[category];
        if (messages && messages.length > 0) {
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            this.showMessage(randomMessage);
        }
    }
    
    updateDisplay() {
        this.elements.hungerValue.textContent = Math.round(this.stats.hunger);
        this.elements.happinessValue.textContent = Math.round(this.stats.happiness);
        this.elements.energyValue.textContent = Math.round(this.stats.energy);
        
        this.elements.hungerBar.style.width = `${this.stats.hunger}%`;
        this.elements.happinessBar.style.width = `${this.stats.happiness}%`;
        this.elements.energyBar.style.width = `${this.stats.energy}%`;
        
        this.elements.dayCounter.textContent = this.daysSurvived;
        this.elements.difficultyLevel.textContent = `${this.difficulty.toFixed(1)}x`;
        this.elements.moodDisplay.textContent = this.mood.charAt(0).toUpperCase() + this.mood.slice(1);
        
        this.updateStatColors();
        this.updateMoodColor();
    }
    
    updateStatColors() {
        const bars = [
            { element: this.elements.hungerBar, value: this.stats.hunger },
            { element: this.elements.happinessBar, value: this.stats.happiness },
            { element: this.elements.energyBar, value: this.stats.energy }
        ];
        
        bars.forEach(bar => {
            if (bar.value <= 25) {
                bar.element.style.background = '#e74c3c';
            } else if (bar.value <= 50) {
                bar.element.style.background = '#f39c12';
            } else {
                bar.element.style.background = '#2ecc71';
            }
        });
    }
    
    updateMoodColor() {
        const moodColors = {
            happy: '#2ecc71',
            neutral: '#3498db',
            depressed: '#9b59b6',
            angry: '#e74c3c',
            sick: '#f39c12'
        };
        
        this.elements.moodDisplay.style.color = moodColors[this.mood] || '#333';
        this.elements.moodDisplay.style.fontWeight = this.mood === 'neutral' ? 'normal' : 'bold';
    }
    
    startStatusDecay() {
        setInterval(() => {
            if (this.isAsleep || this.gameOver) return;
            
            let hungerDecay = (1.2 + this.difficulty * 0.3) * (this.mood === 'angry' ? 1.5 : 1);
            let happinessDecay = (0.8 + this.difficulty * 0.2) * (this.mood === 'sick' ? 1.8 : 1);
            let energyDecay = (0.6 + this.difficulty * 0.15) * (this.isStressed ? 1.4 : 1);
            
            this.stats.hunger = Math.max(this.minStats, this.stats.hunger - hungerDecay);
            this.stats.happiness = Math.max(this.minStats, this.stats.happiness - happinessDecay);
            this.stats.energy = Math.max(this.minStats, this.stats.energy - energyDecay);
            
            this.updateMood();
            this.checkRandomEvents();
            this.updateDisplay();
            this.checkCriticalStats();
            this.checkGameOver();
        }, 2000);
        
        setInterval(() => {
            if (!this.gameOver) {
                this.daysSurvived++;
                this.difficulty = 1 + (this.daysSurvived * 0.1);
                this.showMessage(`Day ${this.daysSurvived} - Difficulty increased!`);
            }
        }, 30000);
    }
    
    startRandomMessages() {
        setInterval(() => {
            if (Date.now() - this.lastActivity > 10000) {
                if (this.isAsleep) {
                    this.showRandomMessage('sleeping');
                } else {
                    this.showRandomMessage('idle');
                }
            }
        }, 8000);
    }
    
    updateMood() {
        if (this.stats.hunger <= 15 && this.stats.happiness <= 15) {
            this.mood = 'angry';
            this.isStressed = true;
        } else if (this.sickChance >= 20) {
            this.mood = 'sick';
        } else if (this.stats.happiness <= 25) {
            this.mood = 'depressed';
        } else if (this.stats.happiness >= 75 && this.stats.energy >= 60) {
            this.mood = 'happy';
            this.isStressed = false;
        } else {
            this.mood = 'neutral';
            this.isStressed = false;
        }
    }
    
    checkRandomEvents() {
        if (Math.random() < 0.02 * this.difficulty) {
            const events = [
                () => {
                    this.stats.happiness = Math.max(this.minStats, this.stats.happiness - 15);
                    this.showMessage("🌩️ A thunderstorm scared Alex!");
                },
                () => {
                    this.stats.energy = Math.max(this.minStats, this.stats.energy - 20);
                    this.showMessage("🏃 Alex chased a mouse and got tired!");
                },
                () => {
                    if (this.sickChance > 0) {
                        this.mood = 'sick';
                        this.showMessage("🤒 Alex caught a cold and feels sick!");
                        this.sickChance = Math.max(0, this.sickChance - 10);
                    }
                },
                () => {
                    this.stats.hunger = Math.max(this.minStats, this.stats.hunger - 12);
                    this.showMessage("🐭 Alex found and ate a mouse (but is still hungry)!");
                }
            ];
            
            const randomEvent = events[Math.floor(Math.random() * events.length)];
            randomEvent();
        }
    }
    
    checkCriticalStats() {
        if (this.isAsleep || this.gameOver) return;
        
        if (this.stats.hunger <= 10) {
            this.showRandomMessage('starving');
        } else if (this.stats.hunger <= 25) {
            this.showRandomMessage('hungry');
        } else if (this.stats.energy <= 10) {
            this.showRandomMessage('exhausted');
        } else if (this.stats.energy <= 25) {
            this.showRandomMessage('tired');
        } else if (this.stats.happiness <= 15) {
            this.showRandomMessage('depressed');
        } else if (this.mood === 'sick') {
            this.showRandomMessage('sick');
        } else if (this.mood === 'angry') {
            this.showRandomMessage('angry');
        } else if (this.stats.happiness >= 80) {
            this.showRandomMessage('happy');
        }
    }
    
    checkGameOver() {
        if (this.stats.hunger <= 5 && this.stats.happiness <= 5) {
            this.gameOver = true;
            this.showRandomMessage('gameOver');
            this.elements.cat.style.opacity = '0.3';
            setTimeout(() => {
                alert(`Game Over! Alex survived ${this.daysSurvived} days. Refresh to try again!`);
            }, 2000);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.alexSimulator = new AlexCatSimulator();
});