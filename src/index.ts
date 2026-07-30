import { initVanroll } from '@ArnieYuan/vanroll_app';
import { setLocale } from './paraglide/runtime.js';
import * as m from './paraglide/messages.js';

window.addEventListener('load', () => {
    const lang = navigator.language || (navigator.languages && navigator.languages[0]) || 'en';
    const shortLang = lang.split('-')[0];

    // Paraglide uses standard locale tags. Let's make sure it's valid, otherwise fallback is handled nicely by setting to 'en'.
    // If setLocale complains, it might throw, so we catch it.
    try {
        // We know we support en, es, fr, de, zh, ja based on our project.inlang setup
        setLocale(shortLang as any);
    } catch(e) {
        setLocale('en');
    }
    const root = document.getElementById('app-root');
    if (root) {
        const gallery = document.createElement('div');
        gallery.style.display = 'flex';
        gallery.style.flexDirection = 'column';
        gallery.style.alignItems = 'center';
        gallery.style.justifyContent = 'center';
        gallery.style.height = '100%';
        gallery.style.backgroundColor = '#8dd7f2';

        const title = document.createElement('h1');
        title.innerText = m.Click_to_Start();
        gallery.appendChild(title);

        const btnContainer = document.createElement('div');
        btnContainer.style.display = 'flex';
        btnContainer.style.flexWrap = 'wrap';
        btnContainer.style.gap = '20px';
        btnContainer.style.justifyContent = 'center';
        btnContainer.style.maxWidth = '800px';
        gallery.appendChild(btnContainer);

        const categories = [
            { name: m.Animal(), file: 'animal.json', icon: '🐾' },
            { name: m.Count(), file: 'count.json', icon: '🔢' },
            { name: m.Drawing(), file: 'drawing.json', icon: '🎨' }
        ];

        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.style.width = '150px';
            btn.style.height = '150px';
            btn.style.display = 'flex';
            btn.style.flexDirection = 'column';
            btn.style.alignItems = 'center';
            btn.style.justifyContent = 'center';
            btn.style.fontSize = '24px';
            btn.style.borderRadius = '15px';
            btn.style.border = 'none';
            btn.style.backgroundColor = '#fff';
            btn.style.cursor = 'pointer';
            btn.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            btn.style.gap = '10px';

            const iconSpan = document.createElement('span');
            iconSpan.innerText = cat.icon;
            iconSpan.style.fontSize = '48px';

            const textSpan = document.createElement('span');
            textSpan.innerText = cat.name;

            btn.appendChild(iconSpan);
            btn.appendChild(textSpan);

            btn.addEventListener('click', () => {
                gallery.remove();
                initVanroll(root, { activitiesUrl: cat.file });
            });

            btnContainer.appendChild(btn);
        });

        root.appendChild(gallery);
    } else {
        console.error("app-root not found");
    }

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('service-worker.js').then(registration => {
            console.log('SW registered: ', registration);
        }).catch(registrationError => {
            console.log('SW registration failed: ', registrationError);
        });
    }
});
