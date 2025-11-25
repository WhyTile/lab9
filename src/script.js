document.addEventListener('DOMContentLoaded', function() {
    const gallery = document.getElementById('gallery');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const clearBtn = document.getElementById('clearBtn');
    const removeLastBtn = document.getElementById('removeLastBtn');
    const reverseBtn = document.getElementById('reverseBtn');
    const status = document.getElementById('status');
    const themeToggle = document.getElementById('themeToggle');
    
    let currentPage = 1;
    let images = [];
    
    loadImages();
    initTheme();

    loadMoreBtn.addEventListener('click', loadMoreImages);
    clearBtn.addEventListener('click', clearGallery);
    removeLastBtn.addEventListener('click', removeLastImage);
    reverseBtn.addEventListener('click', reverseGallery);
    themeToggle.addEventListener('click', toggleTheme);
    
    async function loadImages() {
        showStatus('Завантаження зображень...', 'loading');
        
        try {
            const response = await fetch(`https://picsum.photos/v2/list?page=${currentPage}&limit=4`);
            
            if (!response.ok) {
                throw new Error('Помилка завантаження зображень');
            }
            
            const data = await response.json();
            
            if (data.length === 0) {
                showStatus('Більше зображень немає', 'error');
                return;
            }
            
            displayImages(data);
            images = [...images, ...data];
            showStatus(`Завантажено ${data.length} зображень`, 'success');
            
        } catch (error) {
            console.error('Помилка:', error);
            showStatus('Помилка завантаження зображень', 'error');
        }
    }
    
    function displayImages(imagesArray) {
        if (imagesArray.length === 0) {
            gallery.innerHTML = '<div class="empty-gallery"><p>Галерея порожня. Натисніть "Завантажити ще 4 картинки"</p></div>';
            return;
        }
        
        const emptyMessage = gallery.querySelector('.empty-gallery');
        if (emptyMessage) {
            emptyMessage.remove();
        }
        
        imagesArray.forEach(imageData => {
            const galleryItem = createGalleryItem(imageData);
            gallery.appendChild(galleryItem);
        });
    }
    
    function createGalleryItem(imageData) {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = `https://picsum.photos/id/${imageData.id}/500/300`;
        img.alt = imageData.author;
        img.loading = 'lazy';
        
        const info = document.createElement('div');
        info.className = 'gallery-item-info';
        
        const title = document.createElement('h3');
        title.textContent = `Автор: ${imageData.author}`;
        
        const dimensions = document.createElement('p');
        dimensions.textContent = `Розмір: ${imageData.width} × ${imageData.height}`;
        
        info.appendChild(title);
        info.appendChild(dimensions);
        
        galleryItem.appendChild(img);
        galleryItem.appendChild(info);
        
        return galleryItem;
    }
    
    function loadMoreImages() {
        currentPage++;
        loadImages();
    }
    
    function clearGallery() {
        gallery.innerHTML = '<div class="empty-gallery"><p>Галерея порожня. Натисніть "Завантажити ще 4 картинки"</p></div>';
        images = [];
        currentPage = 1;
        showStatus('Галерея очищена', 'success');
    }
    
    function removeLastImage() {
        const galleryItems = gallery.querySelectorAll('.gallery-item');
        
        if (galleryItems.length > 0) {
            const lastItem = galleryItems[galleryItems.length - 1];
            lastItem.remove();
            images.pop();
            showStatus('Останнє зображення видалено', 'success');
            
            if (gallery.children.length === 0) {
                gallery.innerHTML = '<div class="empty-gallery"><p>Галерея порожня. Натисніть "Завантажити ще 4 картинки"</p></div>';
            }
        } else {
            showStatus('Немає зображень для видалення', 'error');
        }
    }
    
    function reverseGallery() {
        const galleryItems = Array.from(gallery.querySelectorAll('.gallery-item'));
        
        if (galleryItems.length > 0) {
            gallery.innerHTML = '';
            galleryItems.reverse().forEach(item => gallery.appendChild(item));
            images.reverse();
            showStatus('Галерея перевернута', 'success');
        } else {
            showStatus('Немає зображень для перевертання', 'error');
        }
    }
    
    function showStatus(message, type) {
        status.textContent = message;
        status.className = 'status ' + type;
        
        setTimeout(() => {
            status.textContent = '';
            status.className = 'status';
        }, 3000);
    }

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }

    function initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
});