// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('#nav-links');
function closeMenu() {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
}
menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

// Filter project cards
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(filter => {
        filter.classList.toggle('selected', filter === button);
        filter.setAttribute('aria-pressed', String(filter === button));
    });
    projects.forEach(project => {
        project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter;
    });
}));

// Project details
const details = {
    gallery: {type:'CodeAlpha · Task 1', title:'Lenscape Image Gallery', copy:'An internship project for practicing responsive frontend design and JavaScript DOM manipulation.', points:['Category filters for nature, animals and architecture','Image preview with next and previous navigation','Keyboard controls and responsive layouts']},
    farm: {type:'Academic · Software engineering', title:'Farm2Home', copy:'An academic marketplace concept for connecting farmers directly with consumers.', points:['Requirement analysis and SRS','Use-case, class, activity and sequence diagrams','Separate farmer and consumer workflows']},
    tracker: {type:'Personal · Planned learning project', title:'Investment Portfolio Tracker', copy:'A project idea to practice Python, FastAPI, SQLite and frontend development. The implementation is planned, not claimed as complete.', points:['Track investment holdings','Store records in a SQLite database','Explore portfolio summaries and visualizations']},
    portfolio: {type:'CodeAlpha · Task 3', title:'Personal Portfolio', copy:'A responsive, single-page portfolio built with HTML, CSS and vanilla JavaScript.', points:['Accessible navigation and mobile menu','Project filters and details','Resume page, GitHub contact and smooth scrolling']}
};
const dialog = document.querySelector('#project-dialog');
let previousFocus;
function closeDialog(){ dialog.close(); }
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
    const project = details[button.dataset.project];
    previousFocus = button;
    document.querySelector('#dialog-type').textContent = project.type;
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-copy').textContent = project.copy;
    const list = document.querySelector('#dialog-list');
    list.replaceChildren(...project.points.map(point => {
        const li = document.createElement('li'); li.textContent = point; return li;
    }));
    dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', closeDialog);
document.querySelector('#dialog-action').addEventListener('click', event => { event.preventDefault(); closeDialog(); });
dialog.addEventListener('click', event => { if(event.target === dialog) {const r=dialog.getBoundingClientRect(); if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) closeDialog();} });
dialog.addEventListener('close', () => previousFocus?.focus());

// Scroll reveal and navigation state
if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {entry.target.classList.add('visible'); observer.unobserve(entry.target);}
    }), {threshold:0.08});
    document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
    const links = [...navLinks.querySelectorAll('a')];
    const sections = links.map(link => document.querySelector(link.getAttribute('href')));
    function updateNav() {
        const current = sections.filter(section => section.getBoundingClientRect().top <= 150).pop() || sections[0];
        links.forEach(link => link.classList.toggle('active', link.hash === '#' + current.id));
    }
    window.addEventListener('scroll', updateNav, {passive:true}); updateNav();
}

// Copy public GitHub username
document.querySelector('#copy-handle').addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try { await navigator.clipboard.writeText('jenil4064'); status.textContent='Username copied.'; }
    catch { status.textContent='Select and copy jenil4064 manually.'; }
});
