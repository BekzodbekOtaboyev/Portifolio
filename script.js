tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                primary: {
                    light: '#2563EB',
                    dark: '#3B82F6',
                },
                background: {
                    light: '#FFFFFF',
                    dark: '#0F172A',
                },
                card: {
                    light: '#F1F5F9',
                    dark: '#1E293B',
                },
                text: {
                    light: '#0F172A',
                    dark: '#FFFFFF',
                }
            }
        }
    }
}