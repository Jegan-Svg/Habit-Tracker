export const DarkTheme = {
    primary: '#2196F3',
    secondary: '#16213e',
    background: '#1a1a2e',
    surface: '#162544',
    text: '#ffffff',
    textSecondary: 'rgba(255,255,255,0.5)',
    textMuted: 'rgba(255,255,255,0.3)',
    success: '#4CAF50',
    error: '#FF5252',
    warning: '#FF9800',
    accent: '#00D2FF',
    gradient: ['#1a1a2e', '#16213e', '#0f3460'] as const,
};

export const LightTheme = {
    primary: '#2196F3',
    secondary: '#f0f0f5',
    background: '#f8f9fa',
    surface: '#ffffff',
    text: '#1a1a2e',
    textSecondary: 'rgba(0,0,0,0.5)',
    textMuted: 'rgba(0,0,0,0.3)',
    success: '#4CAF50',
    error: '#FF5252',
    warning: '#FF9800',
    accent: '#00D2FF',
    gradient: ['#f8f9fa', '#e9ecef', '#dee2e6'] as const,
};

export const Colors = DarkTheme;

export const CategoryStyles = {
    HEALTH: { color: '#4CAF50', icon: 'heart' as const },
    WORK: { color: '#FF9800', icon: 'briefcase' as const },
    MIND: { color: '#9C27B0', icon: 'brain' as const },
    SOCIAL: { color: '#2196F3', icon: 'account-group' as const },
    FINANCE: { color: '#FFD700', icon: 'currency-usd' as const },
    HOBBY: { color: '#FF5722', icon: 'gamepad-variant' as const },
    PRODUCTIVITY: { color: '#7C4DFF', icon: 'lightning-bolt' as const },
    MINDFULNESS: { color: '#00BFA5', icon: 'leaf' as const },
};

export type CategoryKey = keyof typeof CategoryStyles;
