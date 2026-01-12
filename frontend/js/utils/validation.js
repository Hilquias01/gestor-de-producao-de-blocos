// ================================
// UTILITÁRIOS DE VALIDAÇÃO
// ================================

const ValidationUtils = {
    /**
     * Valida email
     */
    isEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    /**
     * Valida data no formato YYYY-MM-DD
     */
    isDate(date) {
        const regex = /^\d{4}-\d{2}-\d{2}$/;
        if (!regex.test(date)) return false;
        
        const d = new Date(date);
        return d instanceof Date && !isNaN(d);
    },

    /**
     * Valida hora no formato HH:mm
     */
    isTime(time) {
        const regex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;
        return regex.test(time);
    },

    /**
     * Valida número
     */
    isNumber(value) {
        return !isNaN(parseFloat(value)) && isFinite(value);
    },

    /**
     * Valida número positivo
     */
    isPositive(value) {
        return this.isNumber(value) && parseFloat(value) > 0;
    },

    /**
     * Valida número inteiro
     */
    isInteger(value) {
        return Number.isInteger(parseFloat(value));
    },

    /**
     * Valida comprimento mínimo
     */
    minLength(value, length) {
        return value && value.length >= length;
    },

    /**
     * Valida comprimento máximo
     */
    maxLength(value, length) {
        return value && value.length <= length;
    },

    /**
     * Valida se está vazio
     */
    isEmpty(value) {
        return !value || (typeof value === 'string' && value.trim() === '') || value.length === 0;
    },

    /**
     * Valida campo obrigatório
     */
    isRequired(value) {
        return !this.isEmpty(value);
    },

    /**
     * Valida lista de escolhas
     */
    isIn(value, options) {
        return options.includes(value);
    },

    /**
     * Valida formulário inteiro
     */
    validateForm(formElement) {
        const errors = {};
        const inputs = formElement.querySelectorAll('[data-validate]');

        inputs.forEach(input => {
            const rules = input.getAttribute('data-validate').split('|');
            const value = input.value;

            for (let rule of rules) {
                if (rule === 'required') {
                    if (!this.isRequired(value)) {
                        errors[input.name] = 'Campo obrigatório';
                    }
                } else if (rule === 'email') {
                    if (value && !this.isEmail(value)) {
                        errors[input.name] = 'Email inválido';
                    }
                } else if (rule.startsWith('min:')) {
                    const min = parseInt(rule.split(':')[1]);
                    if (value && !this.minLength(value, min)) {
                        errors[input.name] = `Mínimo ${min} caracteres`;
                    }
                } else if (rule.startsWith('max:')) {
                    const max = parseInt(rule.split(':')[1]);
                    if (value && !this.maxLength(value, max)) {
                        errors[input.name] = `Máximo ${max} caracteres`;
                    }
                }
            }
        });

        return Object.keys(errors).length === 0 ? null : errors;
    }
};
