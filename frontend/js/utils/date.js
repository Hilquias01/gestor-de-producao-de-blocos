// ================================
// UTILITÁRIOS DE DATA
// ================================

const DateUtils = {
    /**
     * Formata data para YYYY-MM-DD
     */
    format(date, pattern = 'YYYY-MM-DD') {
        if (typeof date === 'string') {
            date = new Date(date);
        }

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');

        return pattern
            .replace('YYYY', year)
            .replace('MM', month)
            .replace('DD', day)
            .replace('HH', hours)
            .replace('mm', minutes)
            .replace('ss', seconds);
    },

    /**
     * Retorna data de hoje em formato YYYY-MM-DD
     */
    today() {
        return this.format(new Date());
    },

    /**
     * Retorna data de amanhã
     */
    tomorrow() {
        const date = new Date();
        date.setDate(date.getDate() + 1);
        return this.format(date);
    },

    /**
     * Retorna primeiro dia do mês
     */
    firstDayOfMonth() {
        const date = new Date();
        date.setDate(1);
        return this.format(date);
    },

    /**
     * Retorna último dia do mês
     */
    lastDayOfMonth() {
        const date = new Date();
        date.setMonth(date.getMonth() + 1);
        date.setDate(0);
        return this.format(date);
    },

    /**
     * Subtrai dias
     */
    addDays(date, days) {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return this.format(result);
    },

    /**
     * Retorna nome do dia da semana
     */
    dayName(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
        return days[date.getDay()];
    },

    /**
     * Retorna nome do mês
     */
    monthName(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
            'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
        return months[date.getMonth()];
    },

    /**
     * Formata data para exibição amigável
     */
    toReadable(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        return `${this.dayName(date)}, ${date.getDate()} de ${this.monthName(date)}`;
    },

    /**
     * Calcula diferença em dias
     */
    daysBetween(date1, date2) {
        const ms = new Date(date2) - new Date(date1);
        return Math.floor(ms / (24 * 60 * 60 * 1000));
    }
};
