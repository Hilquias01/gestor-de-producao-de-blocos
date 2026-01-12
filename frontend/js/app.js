// ================================
// APLICAÇÃO PRINCIPAL
// ================================

class App {
    constructor() {
        this.currentPage = 'dashboard';
        this.init();
    }

    /**
     * Inicializa a aplicação
     */
    async init() {
        this.setupEventListeners();
        await this.loadPage('dashboard');
    }

    /**
     * Configura listeners de eventos
     */
    setupEventListeners() {
        // Navegação
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = e.currentTarget.getAttribute('data-page');
                this.loadPage(page);
            });
        });

        // Modal
        document.querySelector('.modal-close').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('modal').addEventListener('click', (e) => {
            if (e.target.id === 'modal') {
                this.closeModal();
            }
        });
    }

    /**
     * Carrega página
     */
    async loadPage(page) {
        // Atualizar navegação
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-page') === page) {
                btn.classList.add('active');
            }
        });

        // Ocultar todas as páginas
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });

        // Mostrar página desejada
        const pageElement = document.getElementById(`${page}-page`);
        pageElement.classList.add('active');

        this.currentPage = page;

        // Carregar conteúdo
        switch (page) {
            case 'dashboard':
                await DashboardComponent.render();
                break;
            case 'attendance':
                await AttendanceComponent.render();
                break;
            case 'producao':
                await ProducaoComponent.render();
                break;
            case 'clima':
                await ClimaComponent.render();
                break;
            case 'manutencao':
                await ManutencaoComponent.render();
                break;
            case 'material':
                await MaterialComponent.render();
                break;
            case 'relatorios':
                await RelatoriosComponent.render();
                break;
        }
    }

    /**
     * Abre modal
     */
    openModal(title, content) {
        const modal = document.getElementById('modal');
        const modalBody = document.getElementById('modal-body');
        const modalContent = document.querySelector('.modal-content');

        // Inserir conteúdo
        modalBody.innerHTML = `<h2>${title}</h2>${content}`;

        // Mostrar modal
        modal.classList.add('active');

        // Permitir fechar com ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    /**
     * Fecha modal
     */
    closeModal() {
        const modal = document.getElementById('modal');
        modal.classList.remove('active');
        document.getElementById('modal-body').innerHTML = '';
    }

    /**
     * Mostra notificação (toast)
     */
    showToast(message, type = 'info', duration = 3000) {
        const toast = document.getElementById('toast');

        toast.textContent = message;
        toast.className = `toast active ${type}`;

        setTimeout(() => {
            toast.classList.remove('active');
        }, duration);
    }

    /**
     * Mostra carregamento
     */
    showLoading(container, text = 'Carregando...') {
        container.innerHTML = `
            <div class="empty-state">
                <div class="loading"></div>
                <p>${text}</p>
            </div>
        `;
    }

    /**
     * Mostra erro
     */
    showError(container, message = 'Erro ao carregar dados') {
        container.innerHTML = `
            <div class="alert alert-error">
                <div class="alert-title">⚠️ Erro</div>
                <p>${message}</p>
            </div>
        `;
    }

    /**
     * Mostra estado vazio
     */
    showEmpty(container, icon = '📋', title = 'Nenhum registro', message = 'Não há dados para exibir') {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">${icon}</div>
                <div class="empty-state-title">${title}</div>
                <div class="empty-state-text">${message}</div>
            </div>
        `;
    }
}

// Inicializar app quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
