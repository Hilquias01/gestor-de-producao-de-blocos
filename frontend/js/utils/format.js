// ================================
// UTILITÁRIOS DE FORMATAÇÃO
// ================================

const FormatUtils = {
    /**
     * Formata número como moeda
     */
    currency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    },

    /**
     * Formata número com separadores
     */
    number(value, decimals = 0) {
        return new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(value);
    },

    /**
     * Formata percentual
     */
    percent(value, decimals = 1) {
        return this.number(value, decimals) + '%';
    },

    /**
     * Trunca texto
     */
    truncate(text, length = 50) {
        if (!text) return '';
        return text.length > length ? text.substring(0, length) + '...' : text;
    },

    /**
     * Capitaliza primeira letra
     */
    capitalize(text) {
        if (!text) return '';
        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    },

    /**
     * Converte para uppercase
     */
    uppercase(text) {
        return text ? text.toUpperCase() : '';
    },

    /**
     * Slug (para URLs)
     */
    slug(text) {
        return text
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    },

    /**
     * Remove acentos
     */
    removeAccents(text) {
        return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    },

    /**
     * Formata hora (HH:mm)
     */
    time(value) {
        if (!value) return '';
        if (typeof value !== 'string') return '';
        
        const [hours, minutes] = value.split(':');
        return `${hours}:${minutes}`;
    },

    /**
     * Formata status com badge
     */
    statusBadge(status, colors = CONFIG.COLORS) {
        const color = colors[status.toLowerCase()] || '#6b7280';
        return `<span class="badge" style="background-color: ${color}22; color: ${color}">● ${this.capitalize(status)}</span>`;
    },

    /**
     * Formata booleano
     */
    boolean(value) {
        return value ? '✓ Sim' : '✗ Não';
    }
};
