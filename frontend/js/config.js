// ================================
// CONFIGURAÇÃO
// ================================

const CONFIG = {
    // URL da API Backend
    API_URL: 'http://localhost:8080/api',
    
    // Timeout padrão (ms)
    TIMEOUT: 30000,
    
    // Versão da app
    APP_VERSION: '1.0.0',
    
    // Debug mode
    DEBUG: true,
    
    // Opções de status
    STATUS_ATTENDANCE: ['presente', 'falta', 'atestado', 'férias'],
    STATUS_MANUTENCAO: ['concluída', 'pendente', 'em andamento'],
    TURNOS: ['manhã', 'tarde', 'noite'],
    CONDICOES_CLIMA: ['ensolarado', 'nublado', 'chuvoso', 'parcialmente nublado', 'neblina'],
    TIPOS_MATERIAL: ['cimento', 'areia', 'pedrisco', 'água', 'aditivo'],
    
    // Cores por status
    COLORS: {
        presente: '#10b981',
        falta: '#ef4444',
        atestado: '#f59e0b',
        férias: '#3b82f6',
        'concluída': '#10b981',
        'pendente': '#f59e0b',
        'em andamento': '#3b82f6'
    }
};

// Export para uso global
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}
