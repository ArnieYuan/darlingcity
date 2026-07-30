const translations: Record<string, Record<string, string>> = {
    en: {
        'Click to Start': 'Click to Start',
        'Animal': 'Animal',
        'Count': 'Count',
        'Drawing': 'Drawing'
    },
    es: {
        'Click to Start': 'Haz clic para empezar',
        'Animal': 'Animal',
        'Count': 'Contar',
        'Drawing': 'Dibujar'
    },
    fr: {
        'Click to Start': 'Cliquez pour commencer',
        'Animal': 'Animal',
        'Count': 'Compter',
        'Drawing': 'Dessiner'
    },
    de: {
        'Click to Start': 'Klicken zum Starten',
        'Animal': 'Tier',
        'Count': 'Zählen',
        'Drawing': 'Zeichnen'
    },
    zh: {
        'Click to Start': '点击开始',
        'Animal': '动物',
        'Count': '计数',
        'Drawing': '绘画'
    },
    ja: {
        'Click to Start': 'クリックして開始',
        'Animal': '動物',
        'Count': '数える',
        'Drawing': '描く'
    }
};

export function t(key: string): string {
    const lang = navigator.language || (navigator.languages && navigator.languages[0]) || 'en';
    const shortLang = lang.split('-')[0];

    if (translations[shortLang] && translations[shortLang][key]) {
        return translations[shortLang][key];
    }

    return translations['en'][key] || key;
}
