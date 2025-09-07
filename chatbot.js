// AI Chatbot JavaScript
class Chatbot {
    constructor() {
        this.isOpen = false;
        this.isTyping = false;
        this.messages = [];
        this.initializeElements();
        this.bindEvents();
        this.loadWelcomeMessage();
    }

    initializeElements() {
        this.toggle = document.getElementById('chatbot-toggle');
        this.window = document.getElementById('chatbot-window');
        this.close = document.getElementById('chatbot-close');
        this.messagesContainer = document.getElementById('chatbot-messages');
        this.input = document.getElementById('chatbot-input');
        this.sendButton = document.getElementById('chatbot-send');
        this.suggestionButtons = document.querySelectorAll('.suggestion-btn');
    }

    bindEvents() {
        this.toggle.addEventListener('click', () => this.toggleChat());
        this.close.addEventListener('click', () => this.closeChat());
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Suggestion buttons
        this.suggestionButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const message = e.target.getAttribute('data-message');
                this.input.value = message;
                this.sendMessage();
            });
        });

        // Close chat when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isOpen && !this.window.contains(e.target) && !this.toggle.contains(e.target)) {
                this.closeChat();
            }
        });
    }

    toggleChat() {
        if (this.isOpen) {
            this.closeChat();
        } else {
            this.openChat();
        }
    }

    openChat() {
        this.isOpen = true;
        this.window.classList.add('active');
        this.input.focus();
        this.scrollToBottom();
    }

    closeChat() {
        this.isOpen = false;
        this.window.classList.remove('active');
    }

    loadWelcomeMessage() {
        // Welcome message is already in HTML
        this.scrollToBottom();
    }

    async sendMessage() {
        const message = this.input.value.trim();
        if (!message || this.isTyping) return;

        // Add user message
        this.addMessage(message, 'user');
        this.input.value = '';
        this.input.focus();

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate AI response delay
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response, 'bot');
        }, 1000 + Math.random() * 1000);
    }

    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'message-avatar';
        avatarDiv.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = `<p>${this.escapeHtml(content)}</p>`;

        messageDiv.appendChild(avatarDiv);
        messageDiv.appendChild(contentDiv);
        this.messagesContainer.appendChild(messageDiv);

        this.scrollToBottom();
    }

    showTypingIndicator() {
        this.isTyping = true;
        this.sendButton.disabled = true;

        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span>AI is typing</span>
                    <div class="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        `;

        this.messagesContainer.appendChild(typingDiv);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        this.isTyping = false;
        this.sendButton.disabled = false;
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Skills related questions
        if (message.includes('skill') || message.includes('technology') || message.includes('programming')) {
            return `Kirana DH has expertise in several technologies including:
            
• **Frontend**: HTML5, CSS3, JavaScript
• **Backend**: Java, Spring Boot, Python, Flask
• **Database**: MySQL
• **Tools**: Git, VS Code
• **Cloud**: Docker, Cloud-native applications

He's particularly strong in Java Full Stack Development and has experience building responsive web applications. Would you like to know more about any specific technology?`;
        }

        // Projects related questions
        if (message.includes('project') || message.includes('work') || message.includes('portfolio')) {
            return `Kirana has worked on several impressive projects:

• **E-Learning Platform**: A full-stack platform with user authentication, course management, and dashboard features built with Python, Flask, MySQL, and JavaScript.

• **Cloud Weather App**: A cloud-based weather application containerized with Docker for seamless deployment, built with Python and Flask.

Both projects demonstrate his skills in full-stack development, cloud technologies, and modern web development practices. You can find more details in the Projects section above!`;
        }

        // Education related questions
        if (message.includes('education') || message.includes('degree') || message.includes('university') || message.includes('college')) {
            return `Kirana's educational background includes:

• **Bachelor of Engineering in Computer Science** (2022-2025) from PESCE Mandya
• **Diploma in Computer Science and Engineering** (2019-2022) from CPC Polytechnic Mysore
• **Secondary School (SSLC)** (2018-2019) from GHS Hegguru

He graduated with distinction and completed coursework in Data Structures, Algorithms, Database Management, Web Development, and Software Engineering. His strong academic foundation complements his practical development skills.`;
        }

        // Contact related questions
        if (message.includes('contact') || message.includes('email') || message.includes('linkedin') || message.includes('github') || message.includes('reach')) {
            return `You can connect with Kirana through:

• **Email**: dhkiran4@gmail.com
• **LinkedIn**: linkedin.com/in/kiran-d-h-b756a92ba
• **GitHub**: github.com (check the Projects section for specific repositories)

He's always open to discussing new opportunities, interesting projects, or just having a chat about technology. Feel free to reach out!`;
        }

        // Experience related questions
        if (message.includes('experience') || message.includes('internship') || message.includes('work experience')) {
            return `Kirana is currently sharpening his skills through an internship at Tap Academy, where he's focusing on Java Full Stack Development. 

His experience includes:
• Building responsive, user-friendly web applications
• Working with modern web technologies and Java enterprise development
• Continuous learning and staying updated with the latest in software development

He's passionate about creating applications that deliver value and enjoys solving complex problems.`;
        }

        // General questions about Kirana
        if (message.includes('who') || message.includes('about') || message.includes('tell me about')) {
            return `Kirana DH is a passionate and motivated Java Full Stack Developer with a Computer Science background from PESCE Mandya. 

He's currently interning at Tap Academy, where he's honing his skills in full-stack development. Kirana enjoys building responsive, user-friendly web applications and continuously learning new technologies to stay updated in the world of software development.

His journey in technology started with curiosity to build things that make a difference, and he's particularly interested in creating applications that deliver real value to users.`;
        }

        // Certifications
        if (message.includes('certification') || message.includes('certificate') || message.includes('course')) {
            return `Kirana has several valuable certifications:

• **AI DevOps Engineering** (2025) - Rooman Technology
• **Generative AI** (2024) - Infosys Springboard
• **Machine Learning** (2023) - Infosys Springboard  
• **AI/ML Internship** (2025) - Eduskills

These certifications show his commitment to staying current with emerging technologies like AI, ML, and DevOps practices.`;
        }

        // Default response
        return `I'd be happy to help you learn more about Kirana DH! You can ask me about:

• His skills and technologies
• Projects he's worked on
• Educational background
• Contact information
• Work experience and internships
• Certifications

What would you like to know? You can also use the suggestion buttons below for quick questions!`;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    scrollToBottom() {
        setTimeout(() => {
            this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
        }, 100);
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Chatbot();
});

// Add some fun animations
document.addEventListener('DOMContentLoaded', () => {
    // Add pulse animation to chatbot toggle
    const toggle = document.getElementById('chatbot-toggle');
    if (toggle) {
        setInterval(() => {
            toggle.style.transform = 'scale(1.05)';
            setTimeout(() => {
                toggle.style.transform = 'scale(1)';
            }, 200);
        }, 5000);
    }
});
