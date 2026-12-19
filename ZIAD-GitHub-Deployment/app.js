const $ = (selector) => document.querySelector(selector);
const config = window.ZIAD_CONFIG || {};

// Mobile navigation.
const menu = $('#menu');
menu?.addEventListener('click', () => {
    const isOpen = $('nav').classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
});

// Cinematic reference film (optional; off until permission is confirmed).
const hero = $('#heroVideo');
const controls = $('.videoControls');
const credit = $('.credit');
if (hero && config.enableReferenceFilm) {
    hero.hidden = false;
    controls.hidden = false;
    credit.hidden = false;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        hero.autoplay = false;
        $('#pause').textContent = 'Play';
    }
    hero.src = hero.dataset.src;
    const sync = () => { $('#pause').textContent = hero.paused ? 'Play' : 'Pause'; };
    hero.addEventListener('play', sync);
    hero.addEventListener('pause', sync);
    $('#pause').addEventListener('click', async () => {
        if (!hero.paused) hero.pause();
        else { try { await hero.play(); } catch { sync(); } }
    });
    $('#sound').addEventListener('click', () => {
        hero.muted = !hero.muted;
        $('#sound').textContent = hero.muted ? 'Unmute' : 'Mute';
    });
    hero.addEventListener('error', () => {
        hero.hidden = controls.hidden = credit.hidden = true;
    });
}
const studio = $('#studioVideo');
if (studio && config.enableReferenceFilm) {
    const scrub = $('#scrub');
    const fallback = $('#studioFallback');
    studio.hidden = scrub.parentElement.hidden = $('#studioCredit').hidden = false;
    fallback.hidden = true;
    studio.src = studio.dataset.src;
    scrub.addEventListener('input', () => {
        if (Number.isFinite(studio.duration)) studio.currentTime = studio.duration * scrub.value / 1000;
    });
    studio.addEventListener('timeupdate', () => {
        if (Number.isFinite(studio.duration) && studio.duration > 0) scrub.value = 1000 * studio.currentTime / studio.duration;
    });
    studio.addEventListener('error', () => {
        studio.hidden = scrub.parentElement.hidden = $('#studioCredit').hidden = true;
        fallback.hidden = false;
    });
}

// Portfolio filtering.
const filter = $('#filter');
if (filter) {
    const tiles = [...document.querySelectorAll('#projectGrid .project-tile')];
    const applyFilter = () => {
        const value = filter.value;
        let shown = 0;
        tiles.forEach(tile => {
            const matches = value === 'all' || tile.dataset.status === value || tile.dataset.category === value;
            tile.hidden = !matches;
            if (matches) shown++;
        });
        $('#filterCount').textContent = `${shown} ${shown === 1 ? 'entry' : 'entries'} shown`;
    };
    filter.addEventListener('change', applyFilter);
    applyFilter();
}

// Accessible image enlargement.
document.querySelectorAll('.zoom').forEach(img => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Enlarge ${img.alt || 'image'}`);
    const open = () => {
        const dialog = document.createElement('dialog');
        const close = document.createElement('button');
        const copy = document.createElement('img');
        copy.src = img.currentSrc || img.src;
        copy.alt = img.alt;
        close.textContent = 'Close';
        close.addEventListener('click', () => dialog.close());
        dialog.append(close, copy);
        document.body.append(dialog);
        dialog.addEventListener('close', () => { dialog.remove(); img.focus(); });
        dialog.showModal();
    };
    img.addEventListener('click', open);
    img.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
    });
});

// Contact, consultation and quotation requests all use the same email form.
const form = $('#enquiry');
if (form) {
    const params = new URLSearchParams(location.search);
    const type = { consultation: 'Free consultation', quotation: 'Quotation request', general: 'General enquiry' }[params.get('type')];
    if (type) $('#requestType').value = type;
    $('#projectReference').value = (params.get('project') || '').slice(0, 200);
    const status = $('#formStatus');
    const button = $('#sendEnquiry');
    const key = String(config.web3formsAccessKey || '').trim();
    const configured = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(key);
    form.elements.access_key.value = configured ? key : '';
    const setStatus = (text, kind) => {
        status.textContent = text;
        status.dataset.kind = kind;
    };
    if (!configured) setStatus('Online form activation is pending. Please contact us by email, phone or WhatsApp.', 'notice');
    let sending = false;
    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (sending || !form.reportValidity()) return;
        if (!configured) {
            setStatus('This form is not activated yet. Your message has not been sent. Please use our email or WhatsApp links.', 'error');
            return;
        }
        if (form.elements.botcheck.checked) {
            setStatus('Submission could not be accepted. Please contact us directly.', 'error');
            return;
        }
        const data = Object.fromEntries(new FormData(form));
        if (!data.name.trim() || !data.phone.trim() || !data.message.trim()) {
            setStatus('Please enter your name, phone number and message.', 'error');
            return;
        }
        data.subject = `${data.request_type} — ZIAD website`;
        if (!data.email) delete data.email;
        delete data.botcheck;
        sending = true;
        button.disabled = true;
        button.textContent = 'Sending…';
        setStatus('Sending your enquiry…', 'notice');
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 20000);
        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify(data),
                signal: controller.signal
            });
            const result = await response.json();
            if (!response.ok || result.success !== true) throw new Error('Submission rejected');
            form.reset();
            form.elements.access_key.value = key;
            if (type) $('#requestType').value = type;
            $('#projectReference').value = (params.get('project') || '').slice(0, 200);
            setStatus('Thank you. Your enquiry has been submitted successfully. Our team will be in touch.', 'success');
        } catch {
            setStatus('We could not confirm delivery. Your details have been retained. Please try again or contact us by email or WhatsApp.', 'error');
        } finally {
            clearTimeout(timeout);
            sending = false;
            button.disabled = false;
            button.textContent = 'Send enquiry ↗';
        }
    });
}
