// ===== HOME PAGE - SHOPPING FLOW =====

// Cloth data
const cloths = [
    { id: 1, name: 'Premium Wool Suiting', type: 'suit', quality: 'premium', price: 4500, image: 'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=400', description: '100% Pure Wool - Perfect for formal occasions' },
    { id: 2, name: 'Standard Cotton Suiting', type: 'suit', quality: 'standard', price: 2000, image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400', description: 'Cotton blend - Comfortable and affordable' },
    { id: 3, name: 'Premium Silk Shirt Fabric', type: 'shirt', quality: 'premium', price: 1800, image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400', description: 'Luxurious silk blend - Smooth finish' },
    { id: 4, name: 'Standard Cotton Shirt Fabric', type: 'shirt', quality: 'standard', price: 800, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400', description: 'Pure cotton - Breathable and easy care' },
    { id: 5, name: 'Premium Linen Pants Fabric', type: 'pants', quality: 'premium', price: 2200, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400', description: 'Premium linen - Lightweight and elegant' },
    { id: 6, name: 'Standard Polyester Pants', type: 'pants', quality: 'standard', price: 1200, image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400', description: 'Durable polyester blend - Wrinkle resistant' },
    { id: 7, name: 'Premium Velvet Blazer', type: 'blazer', quality: 'premium', price: 3500, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400', description: 'Rich velvet texture - Perfect for winter' },
    { id: 8, name: 'Standard Blazer Fabric', type: 'blazer', quality: 'standard', price: 1800, image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400', description: 'Classic blazer material - Versatile' }
];

// Tailor data
const tailors = [
    { id: 1, name: 'Rajesh Kumar', contact: '+91 98765 43210', rating: 4.9, price: 1500, speciality: 'Suits & Formal Wear', experience: '15 years' },
    { id: 2, name: 'Mohammed Ali', contact: '+91 98765 43211', rating: 4.7, price: 1200, speciality: 'Shirts & Casual Wear', experience: '12 years' },
    { id: 3, name: 'Suresh Tailors', contact: '+91 98765 43212', rating: 4.8, price: 2000, speciality: 'Premium Tailoring', experience: '20 years' },
    { id: 4, name: 'Amit Sharma', contact: '+91 98765 43213', rating: 4.6, price: 1000, speciality: 'All Types', experience: '10 years' },
    { id: 5, name: 'Fashion Stitch Co.', contact: '+91 98765 43214', rating: 4.9, price: 2500, speciality: 'Designer Wear', experience: '18 years' },
    { id: 6, name: 'Vijay Master', contact: '+91 98765 43215', rating: 4.5, price: 900, speciality: 'Pants & Trousers', experience: '8 years' }
];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    updateNavbar();
    renderCloths();
    renderTailors();
});

// Update navbar
function updateNavbar() {
    const user = localStorage.getItem('user');
    const authBtn = document.getElementById('authBtn');
    const userInfo = document.getElementById('userInfo');
    const userName = document.getElementById('userName');
    
    if (user) {
        const userData = JSON.parse(user);
        authBtn.classList.add('hidden');
        userInfo.classList.remove('hidden');
        userName.textContent = userData.name;
    }
}

function logout() {
    localStorage.clear();
    location.reload();
}

function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('hidden');
}

// ===== CLOTH SELECTION =====

function renderCloths() {
    const grid = document.getElementById('clothGrid');
    const filtered = getFilteredCloths();
    
    grid.innerHTML = filtered.map(cloth => `
        <div class="cloth-card" onclick="selectCloth(${cloth.id})">
            <img src="${cloth.image}" alt="${cloth.name}">
            <div class="info">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span class="type">${cloth.type}</span>
                    <span class="quality ${cloth.quality}">${cloth.quality}</span>
                </div>
                <h3>${cloth.name}</h3>
                <p class="description">${cloth.description}</p>
                <div class="footer">
                    <span class="price">₹${cloth.price}</span>
                    <button class="btn-primary">Select</button>
                </div>
            </div>
        </div>
    `).join('');
}

function getFilteredCloths() {
    const type = document.getElementById('typeFilter').value;
    const quality = document.getElementById('qualityFilter').value;
    const price = document.getElementById('priceFilter').value;
    
    return cloths.filter(cloth => {
        if (type !== 'all' && cloth.type !== type) return false;
        if (quality !== 'all' && cloth.quality !== quality) return false;
        if (price === 'low' && cloth.price > 1500) return false;
        if (price === 'medium' && (cloth.price <= 1500 || cloth.price > 3000)) return false;
        if (price === 'high' && cloth.price <= 3000) return false;
        return true;
    });
}

function filterCloths() {
    renderCloths();
}

function selectCloth(id) {
    const cloth = cloths.find(c => c.id === id);
    localStorage.setItem('selectedCloth', JSON.stringify(cloth));
    goTo('option');
}

// ===== PURCHASE OPTIONS =====

function renderOptions() {
    const cloth = JSON.parse(localStorage.getItem('selectedCloth'));
    
    document.getElementById('selectedCloth').innerHTML = `
        <h3>Selected: ${cloth.name}</h3>
        <p>Type: ${cloth.type} | Quality: ${cloth.quality} | Price: ₹${cloth.price}</p>
    `;
    
    document.getElementById('clothPrice').textContent = `₹${cloth.price}`;
    document.getElementById('readyPrice').textContent = `₹${cloth.price + 900}+`;
}

function selectOption(type) {
    localStorage.setItem('purchaseType', type);
    
    if (type === 'cloth-only') {
        goTo('summary');
    } else {
        goTo('tailor');
    }
}

// ===== TAILOR SELECTION =====

function renderTailors() {
    const grid = document.getElementById('tailorGrid');
    
    grid.innerHTML = tailors.map(tailor => `
        <div class="tailor-card" onclick="selectTailor(${tailor.id})">
            <div class="header">
                <span class="rating">★ ${tailor.rating}</span>
                <span class="experience">${tailor.experience}</span>
            </div>
            <h3>${tailor.name}</h3>
            <p class="detail">🏆 ${tailor.speciality}</p>
            <p class="detail">📞 ${tailor.contact}</p>
            <div class="pricing">
                <p class="stitching-price">Stitching: ₹${tailor.price}</p>
                <button class="btn-primary full-width">Select Tailor</button>
            </div>
        </div>
    `).join('');
}

function renderTailorInfo() {
    const cloth = JSON.parse(localStorage.getItem('selectedCloth'));
    
    document.getElementById('selectedCloth2').innerHTML = `
        <h3>Selected: ${cloth.name}</h3>
        <p>Type: ${cloth.type} | Quality: ${cloth.quality} | Price: ₹${cloth.price}</p>
    `;
}

function selectTailor(id) {
    const tailor = tailors.find(t => t.id === id);
    localStorage.setItem('selectedTailor', JSON.stringify(tailor));
    goTo('summary');
}

// ===== ORDER SUMMARY =====

function renderSummary() {
    const cloth = JSON.parse(localStorage.getItem('selectedCloth'));
    const type = localStorage.getItem('purchaseType');
    const isClothOnly = type === 'cloth-only';
    
    let total = cloth.price;
    let details = `
        <div class="detail-row">
            <span class="label">Cloth:</span>
            <span class="value">${cloth.name}</span>
        </div>
        <div class="detail-row">
            <span class="label">Type:</span>
            <span class="value">${cloth.type}</span>
        </div>
        <div class="detail-row">
            <span class="label">Cloth Price:</span>
            <span class="value">₹${cloth.price}</span>
        </div>
    `;
    
    if (!isClothOnly) {
        const tailor = JSON.parse(localStorage.getItem('selectedTailor'));
        total += tailor.price;
        details += `
            <hr style="margin: 1rem 0; border: none; border-top: 1px solid #e5e7eb;">
            <div class="detail-row">
                <span class="label">Tailor:</span>
                <span class="value">${tailor.name}</span>
            </div>
            <div class="detail-row">
                <span class="label">Stitching:</span>
                <span class="value">₹${tailor.price}</span>
            </div>
        `;
        
        document.getElementById('summaryBadge').innerHTML = '<span class="badge green">Ready-to-Wear Package</span>';
        document.getElementById('summaryBackBtn').setAttribute('onclick', "goTo('tailor')");
    } else {
        document.getElementById('summaryBadge').innerHTML = '<span class="badge blue">Cloth Only</span>';
        document.getElementById('summaryBackBtn').setAttribute('onclick', "goTo('option')");
    }
    
    document.getElementById('summaryDetails').innerHTML = details;
    document.getElementById('totalPrice').textContent = `₹${total}`;
}

// ===== CHECKOUT =====

function checkout() {
    const user = localStorage.getItem('user');
    
    if (!user) {
        alert('Please login to continue');
        location.href = 'login.html';
        return;
    }
    
    goTo('success');
    renderSuccess();
}

function renderSuccess() {
    const cloth = JSON.parse(localStorage.getItem('selectedCloth'));
    const type = localStorage.getItem('purchaseType');
    const isClothOnly = type === 'cloth-only';
    
    let total = cloth.price;
    let days = 3;
    let details = `<p><strong>Cloth:</strong> ${cloth.name} - ₹${cloth.price}</p>`;
    
    if (!isClothOnly) {
        const tailor = JSON.parse(localStorage.getItem('selectedTailor'));
        total += tailor.price;
        days = 7 + Math.floor(tailor.price / 500);
        details += `<p><strong>Tailor:</strong> ${tailor.name} - ₹${tailor.price}</p>`;
    }
    
    const orderId = 'CS' + Math.random().toString(36).substr(2, 6).toUpperCase();
    
    document.getElementById('orderId').textContent = `Order #${orderId}`;
    document.getElementById('deliveryMsg').textContent = isClothOnly 
        ? `Expected Delivery: ${days} days` 
        : `Expected Ready: ${days} days`;
    document.getElementById('orderDetails').innerHTML = details + `<p><strong>Total:</strong> ₹${total}</p>`;
}

// ===== NAVIGATION =====

function goTo(section) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    
    // Show selected section
    document.getElementById(section + 'Section').classList.add('active');
    
    // Update progress
    updateProgress(section);
    
    // Render data for section
    if (section === 'option') renderOptions();
    if (section === 'tailor') renderTailorInfo();
    if (section === 'summary') renderSummary();
    
    // Hide progress bar on success page
    document.getElementById('progressBar').style.display = 
        section === 'success' ? 'none' : 'block';
}

function updateProgress(section) {
    const steps = ['cloth', 'option', 'tailor', 'summary'];
    const currentIndex = steps.indexOf(section);
    const type = localStorage.getItem('purchaseType');
    
    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.remove('active');
        
        // Skip tailor step for cloth-only
        if (type === 'cloth-only' && index === 2) {
            step.style.display = 'none';
            document.querySelectorAll('.arrow')[1].style.display = 'none';
        } else if (index === 2) {
            step.style.display = 'inline';
            document.querySelectorAll('.arrow')[1].style.display = 'inline';
        }
        
        if (index <= currentIndex) {
            step.classList.add('active');
        }
    });
}
