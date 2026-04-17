// Vedanta - Dashboard JavaScript
// Interactive dashboard features

document.addEventListener('DOMContentLoaded', () => {
    
    // Load user data
    const loadUserData = () => {
        const userData = localStorage.getItem('vedanta_user');
        if (userData) {
            try {
                const user = JSON.parse(userData);
                
                // Update UI with user data
                const userNameElements = document.querySelectorAll('.user-name');
                userNameElements.forEach(el => {
                    el.textContent = user.name;
                });
                
                // Update avatar initials
                const avatar = document.querySelector('.user-avatar');
                if (avatar) {
                    const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
                    avatar.textContent = initials;
                }
                
                // Update rank badge
                if (user.rank) {
                    const rankBadge = document.querySelector('.user-rank-badge');
                    if (rankBadge) {
                        rankBadge.textContent = `${user.rank} · 2nd Year`;
                    }
                }
            } catch (e) {
                console.error('Error loading user data:', e);
            }
        }
    };
    
    loadUserData();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    showSearchResults(query);
                }
            }
        });
        
        // Debounced search suggestions
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const query = e.target.value.trim();
                if (query.length > 2) {
                    fetchSearchSuggestions(query);
                }
            }, 300);
        });
    }
    
    // Show search results
    const showSearchResults = (query) => {
        // Demo: Show a modal with results
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6';
        modal.innerHTML = `
            <div class="glass-card-heavy max-w-2xl w-full p-6 rounded-2xl animate-scale-in">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-bold">Search Results: "${query}"</h3>
                    <button class="close-modal text-gray-400 hover:text-white">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="space-y-3 max-h-96 overflow-y-auto">
                    <div class="p-4 bg-white/5 rounded-lg">
                        <p class="text-sm font-medium">🎥 Video: "Farewell 2026 Memories"</p>
                        <p class="text-xs text-gray-400 mt-1">Delta rank · 2 days ago</p>
                    </div>
                    <div class="p-4 bg-white/5 rounded-lg">
                        <p class="text-sm font-medium">🎙️ Soundscape: "Library Ambience - Exam Week"</p>
                        <p class="text-xs text-gray-400 mt-1">Gamma rank · 5 days ago</p>
                    </div>
                    <div class="p-4 bg-white/5 rounded-lg">
                        <p class="text-sm font-medium">📸 AI Tagged: "TechFest 2025 Highlights"</p>
                        <p class="text-xs text-gray-400 mt-1">Beta rank · 1 week ago</p>
                    </div>
                </div>
                <div class="mt-4 pt-4 border-t border-white/10">
                    <p class="text-xs text-purple-400">
                        <i class="fas fa-robot mr-1"></i>
                        AI indexed 24 results in 0.3 seconds
                    </p>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    };
    
    // Fetch search suggestions (demo)
    const fetchSearchSuggestions = (query) => {
        console.log('Fetching suggestions for:', query);
        // In real app, this would call an API
    };
    
    // Memory card interactions
    const memoryCards = document.querySelectorAll('.memory-card');
    memoryCards.forEach(card => {
        // Play button functionality
        const playBtn = card.querySelector('.fa-play')?.parentElement;
        if (playBtn) {
            playBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                simulatePlayback(playBtn);
            });
        }
        
        // Like functionality
        card.addEventListener('dblclick', () => {
            likeMemory(card);
        });
    });
    
    // Simulate media playback
    const simulatePlayback = (button) => {
        const icon = button.querySelector('i');
        
        if (icon.classList.contains('fa-play')) {
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');
            
            // Show playing notification
            showToast('Now playing...', 'info');
            
            // Auto-stop after 5 seconds (demo)
            setTimeout(() => {
                if (icon.classList.contains('fa-pause')) {
                    icon.classList.remove('fa-pause');
                    icon.classList.add('fa-play');
                }
            }, 5000);
        } else {
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
        }
    };
    
    // Like a memory
    const likeMemory = (card) => {
        // Create heart animation
        const heart = document.createElement('div');
        heart.className = 'absolute text-4xl text-pink-500 pointer-events-none animate-float';
        heart.innerHTML = '❤️';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.transform = 'translate(-50%, -50%)';
        
        card.style.position = 'relative';
        card.appendChild(heart);
        
        setTimeout(() => heart.remove(), 1000);
        
        showToast('Memory liked! ❤️', 'success');
    };
    
    // Toast notification
    const showToast = (message, type = 'info') => {
        const toast = document.createElement('div');
        toast.className = `fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-card-heavy px-6 py-3 rounded-full animate-slide-up`;
        
        const colors = {
            success: 'text-emerald-400',
            error: 'text-red-400',
            info: 'text-purple-400'
        };
        
        toast.innerHTML = `
            <span class="${colors[type]} text-sm">${message}</span>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translate(-50%, 20px)';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    };
    
    // Timeline year selection
    const yearItems = document.querySelectorAll('.year-item');
    yearItems.forEach(item => {
        item.addEventListener('click', function() {
            yearItems.forEach(y => {
                y.classList.remove('bg-gradient-to-r', 'from-purple-500/20', 'to-transparent', 'border', 'border-purple-500/30');
                y.querySelector('span:first-child')?.classList.remove('font-medium', 'text-white');
                y.querySelector('span:first-child')?.classList.add('text-gray-400');
            });
            
            this.classList.add('bg-gradient-to-r', 'from-purple-500/20', 'to-transparent', 'border', 'border-purple-500/30');
            this.querySelector('span:first-child')?.classList.add('font-medium', 'text-white');
            this.querySelector('span:first-child')?.classList.remove('text-gray-400');
            
            const year = this.querySelector('span:first-child')?.textContent;
            showToast(`Loading memories from ${year}...`, 'info');
        });
    });
    
    // AI tag interactions
    const aiTags = document.querySelectorAll('.ai-tag');
    aiTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const tagText = this.textContent;
            if (searchInput) {
                searchInput.value = tagText;
                searchInput.focus();
            }
        });
    });
    
    // Add Memory button
    const addMemoryBtn = document.querySelector('.btn-gradient');
    if (addMemoryBtn && addMemoryBtn.textContent.includes('Add Memory')) {
        addMemoryBtn.addEventListener('click', () => {
            showMemoryUploadModal();
        });
    }
    
    // Memory upload modal
    const showMemoryUploadModal = () => {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6';
        modal.innerHTML = `
            <div class="glass-card-heavy max-w-lg w-full p-6 rounded-2xl animate-scale-in">
                <div class="flex items-center justify-between mb-6">
                    <h3 class="text-xl font-bold">Add New Memory</h3>
                    <button class="close-modal text-gray-400 hover:text-white">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm text-gray-400 mb-2">Memory Type</label>
                        <div class="grid grid-cols-3 gap-2">
                            <button class="memory-type-btn p-3 glass-card rounded-lg text-center hover:bg-white/5 transition-all" data-type="video">
                                <i class="fas fa-video text-pink-400 text-xl mb-1"></i>
                                <span class="block text-xs">Video</span>
                            </button>
                            <button class="memory-type-btn p-3 glass-card rounded-lg text-center hover:bg-white/5 transition-all" data-type="audio">
                                <i class="fas fa-headphones text-emerald-400 text-xl mb-1"></i>
                                <span class="block text-xs">Audio</span>
                            </button>
                            <button class="memory-type-btn p-3 glass-card rounded-lg text-center hover:bg-white/5 transition-all" data-type="photo">
                                <i class="fas fa-camera text-amber-400 text-xl mb-1"></i>
                                <span class="block text-xs">Photo</span>
                            </button>
                        </div>
                    </div>
                    
                    <div>
                        <label class="block text-sm text-gray-400 mb-2">Title</label>
                        <input type="text" placeholder="Enter memory title..." class="input-modern w-full">
                    </div>
                    
                    <div>
                        <label class="block text-sm text-gray-400 mb-2">Description</label>
                        <textarea placeholder="Describe this memory..." rows="3" class="input-modern w-full resize-none"></textarea>
                    </div>
                    
                    <div>
                        <label class="block text-sm text-gray-400 mb-2">Upload File</label>
                        <div class="border-2 border-dashed border-white/20 rounded-xl p-6 text-center hover:border-purple-500/50 transition-colors cursor-pointer">
                            <i class="fas fa-cloud-upload-alt text-3xl text-gray-500 mb-2"></i>
                            <p class="text-sm text-gray-400">Drag & drop or click to upload</p>
                            <p class="text-xs text-gray-500 mt-1">Max size: 500MB</p>
                        </div>
                    </div>
                </div>
                
                <div class="flex gap-3 mt-6">
                    <button class="btn-gradient flex-1">Upload Memory</button>
                    <button class="btn-outline-modern flex-1 close-modal">Cancel</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        const closeButtons = modal.querySelectorAll('.close-modal');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => modal.remove());
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
        
        // Memory type selection
        const typeButtons = modal.querySelectorAll('.memory-type-btn');
        typeButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                typeButtons.forEach(b => b.classList.remove('border-purple-500', 'bg-purple-500/10'));
                this.classList.add('border-purple-500', 'bg-purple-500/10');
            });
        });
    };
    
    // Waveform animation control
    const waveformBars = document.querySelectorAll('.waveform-bar');
    if (waveformBars.length > 0) {
        // Randomize heights slightly for more natural look
        waveformBars.forEach(bar => {
            const randomDelay = Math.random() * 0.5;
            bar.style.animationDelay = `${randomDelay}s`;
        });
    }
    
    // Notification bell
    const notificationBell = document.querySelector('.fa-bell')?.parentElement;
    if (notificationBell) {
        notificationBell.addEventListener('click', () => {
            showNotificationPanel();
        });
    }
    
    // Show notification panel
    const showNotificationPanel = () => {
        const panel = document.createElement('div');
        panel.className = 'absolute top-16 right-6 w-80 glass-card-heavy rounded-xl p-4 animate-slide-left z-50';
        panel.innerHTML = `
            <h4 class="text-sm font-semibold mb-3">Notifications</h4>
            <div class="space-y-2">
                <div class="p-3 bg-white/5 rounded-lg">
                    <p class="text-sm">🎥 New video sign-off from Delta rank</p>
                    <p class="text-xs text-gray-500 mt-1">5 minutes ago</p>
                </div>
                <div class="p-3 bg-white/5 rounded-lg">
                    <p class="text-sm">🤖 AI finished indexing 2025 archives</p>
                    <p class="text-xs text-gray-500 mt-1">2 hours ago</p>
                </div>
                <div class="p-3 bg-white/5 rounded-lg">
                    <p class="text-sm">👤 Dr. Sen commented on your memory</p>
                    <p class="text-xs text-gray-500 mt-1">Yesterday</p>
                </div>
            </div>
            <button class="w-full mt-3 text-xs text-purple-400 hover:text-purple-300 transition-colors">
                Mark all as read
            </button>
        `;
        
        notificationBell.style.position = 'relative';
        notificationBell.appendChild(panel);
        
        // Close on click outside
        setTimeout(() => {
            const closePanel = (e) => {
                if (!panel.contains(e.target) && e.target !== notificationBell) {
                    panel.remove();
                    document.removeEventListener('click', closePanel);
                }
            };
            document.addEventListener('click', closePanel);
        }, 100);
    };
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K for search focus
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput?.focus();
        }
        
        // Escape to close modals
        if (e.key === 'Escape') {
            document.querySelectorAll('.fixed.inset-0').forEach(modal => modal.remove());
        }
    });
    
    // Logout functionality
    const logout = () => {
        localStorage.removeItem('vedanta_user');
        window.location.href = 'index.html';
    };
    
    // Add logout to user menu (if exists)
    const userMenu = document.querySelector('.user-avatar')?.parentElement;
    if (userMenu) {
        userMenu.addEventListener('click', (e) => {
            const menu = document.createElement('div');
            menu.className = 'absolute top-12 right-0 w-48 glass-card-heavy rounded-xl p-2 animate-scale-in z-50';
            menu.innerHTML = `
                <button class="w-full text-left px-4 py-2 hover:bg-white/5 rounded-lg transition-colors text-sm">
                    <i class="fas fa-user mr-2"></i>Profile
                </button>
                <button class="w-full text-left px-4 py-2 hover:bg-white/5 rounded-lg transition-colors text-sm">
                    <i class="fas fa-cog mr-2"></i>Settings
                </button>
                <hr class="my-2 border-white/10">
                <button class="logout-btn w-full text-left px-4 py-2 hover:bg-red-500/10 rounded-lg transition-colors text-sm text-red-400">
                    <i class="fas fa-sign-out-alt mr-2"></i>Logout
                </button>
            `;
            
            userMenu.style.position = 'relative';
            userMenu.appendChild(menu);
            
            menu.querySelector('.logout-btn').addEventListener('click', logout);
            
            setTimeout(() => {
                const closeMenu = (e) => {
                    if (!menu.contains(e.target)) {
                        menu.remove();
                        document.removeEventListener('click', closeMenu);
                    }
                };
                document.addEventListener('click', closeMenu);
            }, 100);
        });
    }
    
    console.log('%c Vedanta Dashboard · Living Archive ', 'background: linear-gradient(135deg, #8b5cf6, #ec4899); color: white; font-size: 14px; padding: 4px 8px; border-radius: 4px;');
    console.log('%c Welcome to your institutional memory vault ', 'background: #0a0a0f; color: #a78bfa; font-size: 12px; padding: 2px 6px; border-radius: 2px;');
});

// Utility functions
const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    }).format(new Date(date));
};

const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diff = (now - past) / 1000;
    
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
    return formatDate(timestamp);
};

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatDate,
        formatTimeAgo
    };
}