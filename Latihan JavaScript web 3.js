// Inisialisasi AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
    
    // Inisialisasi semua chart
    initSalesChart();
    initMonthlyChart();
    initBrandChart();
    
    // Counter animation untuk statistik
    initCounterAnimation();
    
    // Form submission handler
    initContactForm();
    
    // Navbar scroll effect
    initNavbarScroll();
});

// Chart 1: Main Sales Trend Chart
function initSalesChart() {
    const ctx = document.getElementById('salesChart').getContext('2d');
    
    const salesData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
        datasets: [
            {
                label: 'Penjualan Aktual',
                data: [45, 52, 48, 60, 75, 85, 92, 88, 78, 95, 110, 125],
                backgroundColor: 'rgba(13, 110, 253, 0.2)',
                borderColor: 'rgba(13, 110, 253, 1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: 'rgba(13, 110, 253, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7
            },
            {
                label: 'Target Penjualan',
                data: [40, 45, 50, 55, 60, 70, 80, 85, 90, 95, 100, 110],
                backgroundColor: 'rgba(255, 193, 7, 0.1)',
                borderColor: 'rgba(255, 193, 7, 1)',
                borderWidth: 2,
                borderDash: [5, 5],
                tension: 0.4,
                fill: false,
                pointBackgroundColor: 'rgba(255, 193, 7, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4
            }
        ]
    };
    
    new Chart(ctx, {
        type: 'line',
        data: salesData,
        options: getChartOptions('Trend Penjualan Tahunan 2025')
    });
}

// Chart 2: Monthly Performance Bar Chart
function initMonthlyChart() {
    const ctx = document.getElementById('monthlyChart').getContext('2d');
    
    const monthlyData = {
        labels: ['LC 300', 'S 500', 'Range Rover', 'RX 350', 'GR 86', 'Urus'],
        datasets: [{
            label: 'Unit Terjual',
            data: [25, 18, 22, 15, 12, 8],
            backgroundColor: [
                'rgba(13, 110, 253, 0.8)',
                'rgba(40, 167, 69, 0.8)',
                'rgba(255, 193, 7, 0.8)',
                'rgba(220, 53, 69, 0.8)',
                'rgba(111, 66, 193, 0.8)',
                'rgba(253, 126, 20, 0.8)'
            ],
            borderColor: [
                'rgba(13, 110, 253, 1)',
                'rgba(40, 167, 69, 1)',
                'rgba(255, 193, 7, 1)',
                'rgba(220, 53, 69, 1)',
                'rgba(111, 66, 193, 1)',
                'rgba(253, 126, 20, 1)'
            ],
            borderWidth: 2,
            borderRadius: 8,
            borderSkipped: false,
        }]
    };
    
    new Chart(ctx, {
        type: 'bar',
        data: monthlyData,
        options: getChartOptions('Penjualan per Model')
    });
}

// Chart 3: Brand Market Share Doughnut Chart
function initBrandChart() {
    const ctx = document.getElementById('brandChart').getContext('2d');
    
    const brandData = {
        labels: ['Toyota', 'Mercedes', 'Land Rover', 'Lexus', 'Lamborghini'],
        datasets: [{
            data: [30, 25, 20, 15, 10],
            backgroundColor: [
                'rgba(13, 110, 253, 0.8)',
                'rgba(40, 167, 69, 0.8)',
                'rgba(255, 193, 7, 0.8)',
                'rgba(220, 53, 69, 0.8)',
                'rgba(111, 66, 193, 0.8)'
            ],
            borderColor: [
                'rgba(13, 110, 253, 1)',
                'rgba(40, 167, 69, 1)',
                'rgba(255, 193, 7, 1)',
                'rgba(220, 53, 69, 1)',
                'rgba(111, 66, 193, 1)'
            ],
            borderWidth: 2,
            hoverOffset: 15
        }]
    };
    
    new Chart(ctx, {
        type: 'doughnut',
        data: brandData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: 'white',
                        font: {
                            size: 12,
                            family: "'Poppins', sans-serif"
                        },
                        padding: 20
                    }
                },
                title: {
                    display: true,
                    text: 'Market Share Brand',
                    color: 'white',
                    font: {
                        size: 16,
                        weight: 'bold',
                        family: "'Poppins', sans-serif"
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = Math.round((value / total) * 100);
                            return `${label}: ${value}% (${percentage}% of total)`;
                        }
                    }
                }
            },
            cutout: '50%',
            animation: {
                animateScale: true,
                animateRotate: true
            }
        }
    });
}

// Common chart options configuration
function getChartOptions(title) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    color: 'white',
                    font: {
                        size: 12,
                        family: "'Poppins', sans-serif"
                    },
                    padding: 20
                }
            },
            title: {
                display: true,
                text: title,
                color: 'white',
                font: {
                    size: 16,
                    weight: 'bold',
                    family: "'Poppins', sans-serif"
                },
                padding: {
                    bottom: 20
                }
            },
            tooltip: {
                mode: 'index',
                intersect: false,
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleColor: 'white',
                bodyColor: 'white',
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 1,
                padding: 12,
                boxPadding: 6,
                usePointStyle: true
            }
        },
        scales: {
            x: {
                ticks: {
                    color: 'rgba(255, 255, 255, 0.8)',
                    font: {
                        family: "'Poppins', sans-serif"
                    }
                },
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)',
                    drawBorder: false
                }
            },
            y: {
                ticks: {
                    color: 'rgba(255, 255, 255, 0.8)',
                    font: {
                        family: "'Poppins', sans-serif"
                    }
                },
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)',
                    drawBorder: false
                },
                beginAtZero: true
            }
        },
        interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false
        },
        animation: {
            duration: 1000,
            easing: 'easeOutQuart'
        },
        elements: {
            line: {
                tension: 0.4
            }
        }
    };
}

// Counter animation untuk statistik
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-target');
                const count = +entry.target.innerText;
                const inc = target / speed;
                
                if (count < target) {
                    entry.target.innerText = Math.ceil(count + inc);
                    setTimeout(() => initCounterAnimation(), 1);
                } else {
                    entry.target.innerText = target;
                }
            }
        });
    });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Contact form handler
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulasi pengiriman form
            const formData = new FormData(contactForm);
            const name = formData.get('name') || document.getElementById('name').value;
            
            // Tampilkan pesan sukses
            alert(`Terima kasih ${name}! Pesan Anda telah berhasil dikirim. Tim kami akan segera menghubungi Anda.`);
            
            // Reset form
            contactForm.reset();
        });
    }
}

// Navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
}

// Smooth scrolling untuk anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Chart resize handler untuk responsivitas
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
        // Charts akan otomatis resize karena responsive: true
        console.log('Charts diresize untuk desain responsif');
    }, 250);
});