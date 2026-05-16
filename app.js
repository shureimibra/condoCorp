document.addEventListener('DOMContentLoaded', () => {
    // Mobile Sidebar Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            sidebar.style.transform = sidebar.style.transform === 'translateX(0px)' ? 'translateX(-100%)' : 'translateX(0px)';
        });
    }

    // Tabs functionality
    const tabs = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active', 'show'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            const target = document.getElementById(tab.dataset.target);
            if(target) {
                target.classList.add('active', 'show');
            }
        });
    });

    // Mock Condolence Message Submission
    const messageForm = document.getElementById('condolence-form');
    if (messageForm) {
        messageForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const textarea = messageForm.querySelector('textarea');
            if(textarea.value.trim() !== '') {
                alert('Message submitted for review. (Enterprise Rule: Pending moderation if keywords match)');
                textarea.value = '';
            }
        });
    }

    // Mock Contribution Form
    const contribForm = document.getElementById('contribution-form');
    if (contribForm) {
        contribForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const amount = document.getElementById('amount').value;
            const anonymous = document.getElementById('anonymous').checked;
            alert(`Contribution of $${amount} initiated. ${anonymous ? '(Anonymous Mode)' : ''} Redirecting to internal payment gateway...`);
        });
    }

    // Mock Approval Action
    const approveBtns = document.querySelectorAll('.btn-approve');
    approveBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            alert('Notice approved. Applying 1-hour publish delay (Enterprise Rule).');
            row.style.opacity = '0.5';
            setTimeout(() => row.remove(), 500);
        });
    });
});
