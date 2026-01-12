// ================================
// API CLIENT
// ================================

class API {
    constructor() {
        this.baseURL = CONFIG.API_URL;
        this.timeout = CONFIG.TIMEOUT;
    }

    /**
     * Faz requisição HTTP genérica
     */
    async request(endpoint, method = 'GET', data = null, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        const config = {
            method,
            headers,
        };

        if (data && (method === 'POST' || method === 'PUT')) {
            config.body = JSON.stringify(data);
        }

        try {
            const response = await Promise.race([
                fetch(url, config),
                new Promise((_, reject) =>
                    setTimeout(() => reject(new Error('Request timeout')), this.timeout)
                )
            ]);

            const contentType = response.headers.get('content-type');
            let responseData = null;

            if (contentType && contentType.includes('application/json')) {
                responseData = await response.json();
            } else {
                responseData = await response.text();
            }

            if (!response.ok) {
                const error = new Error('API Error');
                error.status = response.status;
                error.data = responseData;
                throw error;
            }

            if (CONFIG.DEBUG) {
                console.log(`✓ ${method} ${endpoint}`, responseData);
            }

            return responseData;

        } catch (error) {
            if (CONFIG.DEBUG) {
                console.error(`✗ ${method} ${endpoint}`, error);
            }
            throw error;
        }
    }

    // ================================
    // PRESENÇA (ATTENDANCE)
    // ================================

    async getAttendances(filters = {}) {
        let endpoint = '/attendances';
        const params = new URLSearchParams();
        
        if (filters.nome) params.append('nome', filters.nome);
        if (filters.status) params.append('status', filters.status);
        
        if (params.toString()) {
            endpoint += `/buscar/nome?${params.toString()}`;
        }
        
        return this.request(endpoint);
    }

    async getAttendanceById(id) {
        return this.request(`/attendances/${id}`);
    }

    async getAttendancesByName(nome) {
        return this.request(`/attendances/buscar/nome?nome=${encodeURIComponent(nome)}`);
    }

    async getAttendancesByStatus(status) {
        return this.request(`/attendances/buscar/status?status=${encodeURIComponent(status)}`);
    }

    async getAttendancesByPeriod(inicio, fim) {
        return this.request(`/attendances/buscar/periodo?inicio=${inicio}&fim=${fim}`);
    }

    async createAttendance(data) {
        return this.request('/attendances', 'POST', data);
    }

    async updateAttendance(id, data) {
        return this.request(`/attendances/${id}`, 'PUT', data);
    }

    async deleteAttendance(id) {
        return this.request(`/attendances/${id}`, 'DELETE');
    }

    // ================================
    // PRODUÇÃO
    // ================================

    async getProducoes(filters = {}) {
        let endpoint = '/producoes';
        const params = new URLSearchParams();
        
        if (filters.turno) params.append('turno', filters.turno);
        if (filters.inicio && filters.fim) {
            return this.request(`/producoes/buscar/periodo?inicio=${filters.inicio}&fim=${filters.fim}`);
        }
        
        return this.request(endpoint);
    }

    async getProducaoById(id) {
        return this.request(`/producoes/${id}`);
    }

    async getProducoesByTurno(turno) {
        return this.request(`/producoes/buscar/turno?turno=${encodeURIComponent(turno)}`);
    }

    async getProducoesByPeriod(inicio, fim) {
        return this.request(`/producoes/buscar/periodo?inicio=${inicio}&fim=${fim}`);
    }

    async createProducao(data) {
        return this.request('/producoes', 'POST', data);
    }

    async updateProducao(id, data) {
        return this.request(`/producoes/${id}`, 'PUT', data);
    }

    async deleteProducao(id) {
        return this.request(`/producoes/${id}`, 'DELETE');
    }

    // ================================
    // CLIMA
    // ================================

    async getClimas() {
        return this.request('/climas');
    }

    async getClimaById(id) {
        return this.request(`/climas/${id}`);
    }

    async getClimaByDate(data) {
        return this.request(`/climas/buscar/data?data=${data}`);
    }

    async getClimasByPeriod(inicio, fim) {
        return this.request(`/climas/buscar/periodo?inicio=${inicio}&fim=${fim}`);
    }

    async createClima(data) {
        return this.request('/climas', 'POST', data);
    }

    async updateClima(id, data) {
        return this.request(`/climas/${id}`, 'PUT', data);
    }

    async deleteClima(id) {
        return this.request(`/climas/${id}`, 'DELETE');
    }

    // ================================
    // MANUTENÇÃO
    // ================================

    async getManutencoes() {
        return this.request('/manutencoes');
    }

    async getManutencaoById(id) {
        return this.request(`/manutencoes/${id}`);
    }

    async getManutencoesByMaquina(maquina) {
        return this.request(`/manutencoes/buscar/maquina?maquina=${encodeURIComponent(maquina)}`);
    }

    async getManutencoesByStatus(status) {
        return this.request(`/manutencoes/buscar/status?status=${encodeURIComponent(status)}`);
    }

    async getManutencoesByPeriod(inicio, fim) {
        return this.request(`/manutencoes/buscar/periodo?inicio=${inicio}&fim=${fim}`);
    }

    async createManutencao(data) {
        return this.request('/manutencoes', 'POST', data);
    }

    async updateManutencao(id, data) {
        return this.request(`/manutencoes/${id}`, 'PUT', data);
    }

    async deleteManutencao(id) {
        return this.request(`/manutencoes/${id}`, 'DELETE');
    }

    // ================================
    // MATERIAL
    // ================================

    async getMateriais() {
        return this.request('/materiais');
    }

    async getMaterialById(id) {
        return this.request(`/materiais/${id}`);
    }

    async getMaterialByTipo(tipo) {
        return this.request(`/materiais/buscar/tipo?tipo=${encodeURIComponent(tipo)}`);
    }

    async getMateriaisBaixoMinimo() {
        return this.request('/materiais/alerta/minimo');
    }

    async createMaterial(data) {
        return this.request('/materiais', 'POST', data);
    }

    async updateMaterial(id, data) {
        return this.request(`/materiais/${id}`, 'PUT', data);
    }

    async deleteMaterial(id) {
        return this.request(`/materiais/${id}`, 'DELETE');
    }

    // ================================
    // FUNCIONÁRIOS
    // ================================

    async getFuncionarios() {
        return this.request('/funcionarios');
    }

    async getFuncionarioById(id) {
        return this.request(`/funcionarios/${id}`);
    }

    async getFuncionariosByNome(nome) {
        return this.request(`/funcionarios/buscar/nome?nome=${encodeURIComponent(nome)}`);
    }

    async getFuncionariosAtivos() {
        return this.request('/funcionarios/filtro/ativos');
    }

    async createFuncionario(data) {
        return this.request('/funcionarios', 'POST', data);
    }

    async updateFuncionario(id, data) {
        return this.request(`/funcionarios/${id}`, 'PUT', data);
    }

    async deleteFuncionario(id) {
        return this.request(`/funcionarios/${id}`, 'DELETE');
    }

    // ================================
    // RELATÓRIOS
    // ================================

    async getResumoPresenca(inicio, fim) {
        return this.request(`/relatorios/presenca?inicio=${inicio}&fim=${fim}`);
    }

    async getResumoProducao(inicio, fim) {
        return this.request(`/relatorios/producao?inicio=${inicio}&fim=${fim}`);
    }

    async getResumoPeriodo(inicio, fim) {
        return this.request(`/relatorios/periodo?inicio=${inicio}&fim=${fim}`);
    }

    async getResumoProdutividade(inicio, fim) {
        return this.request(`/relatorios/produtividade?inicio=${inicio}&fim=${fim}`);
    }

    async getDiasAlerta(inicio, fim) {
        return this.request(`/relatorios/dias-alerta?inicio=${inicio}&fim=${fim}`);
    }

    async getCorrelacaoPresencaProducao(inicio, fim) {
        return this.request(`/relatorios/correlacao?inicio=${inicio}&fim=${fim}`);
    }

    async getMediaProducaoPorTurno(inicio, fim) {
        return this.request(`/relatorios/media-turno?inicio=${inicio}&fim=${fim}`);
    }

    async getIndicadoresOperacionais(inicio, fim) {
        return this.request(`/relatorios/indicadores?inicio=${inicio}&fim=${fim}`);
    }
}

// Instância global
const api = new API();
