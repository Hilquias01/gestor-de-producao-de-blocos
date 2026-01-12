// ================================
// COMPONENTE: CLIMA
// ================================

const ClimaComponent = {
    async render() {
        const container = document.getElementById('clima-container');
        app.showLoading(container);

        try {
            const climas = await api.getClimas();

            container.innerHTML = `
                <h2>🌦️ Clima</h2>

                <div class="filter-bar">
                    <div class="filter-group">
                        <button class="btn btn-success filter-btn" onclick="ClimaComponent.openForm()">➕ Novo Registro</button>
                    </div>
                </div>

                <div id="clima-list"></div>
            `;

            this.renderList(climas, container);

        } catch (error) {
            app.showError(container, `Erro: ${error.message}`);
        }
    },

    renderList(climas, parent) {
        const container = parent.querySelector('#clima-list') || parent;

        if (climas.length === 0) {
            app.showEmpty(container, '☁️', 'Nenhum Registro', 'Não há registros climáticos');
            return;
        }

        container.innerHTML = `
            <div class="grid grid-2">
                ${climas.slice().reverse().map(c => `
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">${DateUtils.toReadable(c.data)}</h3>
                        </div>
                        <div class="card-body">
                            <p><strong>Manhã:</strong> ${FormatUtils.capitalize(c.condicaoManha)}</p>
                            <p><strong>Tarde:</strong> ${FormatUtils.capitalize(c.condicaoTarde)}</p>
                            ${c.temperatura ? `<p><strong>Temperatura:</strong> ${c.temperatura}°C</p>` : ''}
                            ${c.observacoes ? `<p><strong>Observações:</strong> ${c.observacoes}</p>` : ''}
                        </div>
                        <div class="card-footer">
                            <button class="btn btn-secondary btn-small" onclick="ClimaComponent.edit(${c.id})">✏️ Editar</button>
                            <button class="btn btn-danger btn-small" onclick="ClimaComponent.delete(${c.id})">🗑️ Deletar</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    openForm(id = null) {
        app.openModal(id ? 'Editar Clima' : 'Novo Registro de Clima', `
            <form id="clima-form" class="form">
                <div class="form-group">
                    <label>Data *</label>
                    <input type="date" name="data" required value="${DateUtils.today()}">
                </div>
                <div class="form-group">
                    <label>Condição Manhã *</label>
                    <select name="condicaoManha" required>
                        <option value="">Selecione</option>
                        <option value="ensolarado">☀️ Ensolarado</option>
                        <option value="nublado">☁️ Nublado</option>
                        <option value="chuvoso">🌧️ Chuvoso</option>
                        <option value="parcialmente nublado">⛅ Parcialmente Nublado</option>
                        <option value="neblina">🌫️ Neblina</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Condição Tarde *</label>
                    <select name="condicaoTarde" required>
                        <option value="">Selecione</option>
                        <option value="ensolarado">☀️ Ensolarado</option>
                        <option value="nublado">☁️ Nublado</option>
                        <option value="chuvoso">🌧️ Chuvoso</option>
                        <option value="parcialmente nublado">⛅ Parcialmente Nublado</option>
                        <option value="neblina">🌫️ Neblina</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Temperatura (°C)</label>
                    <input type="number" name="temperatura" min="-50" max="60" step="0.1" placeholder="25">
                </div>
                <div class="form-group">
                    <label>Observações</label>
                    <textarea name="observacoes" placeholder="Anotações adicionais"></textarea>
                </div>
                <div class="btn-group">
                    <button type="submit" class="btn btn-primary">💾 Salvar</button>
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">❌ Cancelar</button>
                </div>
            </form>
        `);
    },

    async edit(id) {
        try {
            const clima = await api.getClimaById(id);
            this.openForm(id);
            const form = document.getElementById('clima-form');
            Object.keys(clima).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                if (input) input.value = clima[key];
            });
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                await api.updateClima(id, Object.fromEntries(new FormData(form)));
                app.closeModal();
                app.showToast('Atualizado!', 'success');
                await this.render();
            });
        } catch (error) {
            app.showToast('Erro: ' + error.message, 'error');
        }
    },

    async delete(id) {
        if (confirm('Deletar?')) {
            await api.deleteClima(id);
            app.showToast('Deletado!', 'success');
            await this.render();
        }
    }
};

// ================================
// COMPONENTE: MANUTENÇÃO
// ================================

const ManutencaoComponent = {
    async render() {
        const container = document.getElementById('manutencao-container');
        app.showLoading(container);

        try {
            const manutencoes = await api.getManutencoes();

            container.innerHTML = `
                <h2>🛠️ Manutenção</h2>

                <div class="filter-bar">
                    <div class="filter-group">
                        <select id="filter-status" class="form-control">
                            <option value="">Todos os Status</option>
                            <option value="concluída">✓ Concluída</option>
                            <option value="pendente">⏳ Pendente</option>
                            <option value="em andamento">▶️ Em Andamento</option>
                        </select>
                        <button class="btn btn-success filter-btn" onclick="ManutencaoComponent.openForm()">➕ Novo Registro</button>
                    </div>
                </div>

                <div id="manutencao-list"></div>
            `;

            this.renderList(manutencoes, container);
            document.getElementById('filter-status')?.addEventListener('change', () => this.filterAndRender());

        } catch (error) {
            app.showError(container, `Erro: ${error.message}`);
        }
    },

    async filterAndRender() {
        const status = document.getElementById('filter-status').value;
        let manutencoes = await api.getManutencoes();
        if (status) manutencoes = manutencoes.filter(m => m.status === status);
        this.renderList(manutencoes, document.getElementById('manutencao-list').parentElement);
    },

    renderList(manutencoes, parent) {
        const container = parent.querySelector('#manutencao-list') || parent;

        if (manutencoes.length === 0) {
            app.showEmpty(container, '🛠️', 'Nenhuma Manutenção', 'Não há registros');
            return;
        }

        container.innerHTML = `
            <div class="grid grid-2">
                ${manutencoes.map(m => `
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">${m.maquina}</h3>
                        </div>
                        <div class="card-body">
                            <p><strong>Data:</strong> ${DateUtils.toReadable(m.data)}</p>
                            <p><strong>Descrição:</strong> ${m.descricao}</p>
                            <p><strong>Valor:</strong> ${FormatUtils.currency(m.valor)}</p>
                            <p><strong>Status:</strong> ${this.getStatusBadge(m.status)}</p>
                        </div>
                        <div class="card-footer">
                            <button class="btn btn-secondary btn-small" onclick="ManutencaoComponent.edit(${m.id})">✏️</button>
                            <button class="btn btn-danger btn-small" onclick="ManutencaoComponent.delete(${m.id})">🗑️</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    getStatusBadge(status) {
        const colors = { 'concluída': '#10b981', 'pendente': '#f59e0b', 'em andamento': '#3b82f6' };
        const icons = { 'concluída': '✓', 'pendente': '⏳', 'em andamento': '▶️' };
        const color = colors[status] || '#6b7280';
        return `<span class="badge" style="background-color: ${color}22; color: ${color}">${icons[status]} ${FormatUtils.capitalize(status)}</span>`;
    },

    openForm(id = null) {
        app.openModal(id ? 'Editar Manutenção' : 'Nova Manutenção', `
            <form id="manutencao-form" class="form">
                <div class="form-group">
                    <label>Data *</label>
                    <input type="date" name="data" required value="${DateUtils.today()}">
                </div>
                <div class="form-group">
                    <label>Máquina *</label>
                    <input type="text" name="maquina" required placeholder="Nome da máquina">
                </div>
                <div class="form-group">
                    <label>Descrição *</label>
                    <textarea name="descricao" required placeholder="O que foi feito"></textarea>
                </div>
                <div class="form-group">
                    <label>Valor *</label>
                    <input type="number" name="valor" required min="0" step="0.01" placeholder="0.00">
                </div>
                <div class="form-group">
                    <label>Status *</label>
                    <select name="status" required>
                        <option value="">Selecione</option>
                        <option value="concluída">✓ Concluída</option>
                        <option value="pendente">⏳ Pendente</option>
                        <option value="em andamento">▶️ Em Andamento</option>
                    </select>
                </div>
                <div class="btn-group">
                    <button type="submit" class="btn btn-primary">💾 Salvar</button>
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">❌ Cancelar</button>
                </div>
            </form>
        `);
    },

    async edit(id) {
        try {
            const m = await api.getManutencaoById(id);
            this.openForm(id);
            const form = document.getElementById('manutencao-form');
            Object.keys(m).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                if (input) input.value = m[key];
            });
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                await api.updateManutencao(id, Object.fromEntries(new FormData(form)));
                app.closeModal();
                app.showToast('Atualizado!', 'success');
                await this.render();
            });
        } catch (error) {
            app.showToast('Erro: ' + error.message, 'error');
        }
    },

    async delete(id) {
        if (confirm('Deletar?')) {
            await api.deleteManutencao(id);
            app.showToast('Deletado!', 'success');
            await this.render();
        }
    }
};

// ================================
// COMPONENTE: MATERIAL
// ================================

const MaterialComponent = {
    async render() {
        const container = document.getElementById('material-container');
        app.showLoading(container);

        try {
            const materiais = await api.getMateriais();

            container.innerHTML = `
                <h2>📦 Material</h2>

                <div class="filter-bar">
                    <div class="filter-group">
                        <button class="btn btn-success filter-btn" onclick="MaterialComponent.openForm()">➕ Novo Material</button>
                        <button class="btn btn-warning filter-btn" onclick="MaterialComponent.showLow()">⚠️ Baixo Estoque</button>
                    </div>
                </div>

                <div id="material-list"></div>
            `;

            this.renderList(materiais, container);

        } catch (error) {
            app.showError(container, `Erro: ${error.message}`);
        }
    },

    async showLow() {
        const baixos = await api.getMateriaisBaixoMinimo();
        this.renderList(baixos, document.getElementById('material-list').parentElement);
    },

    renderList(materiais, parent) {
        const container = parent.querySelector('#material-list') || parent;

        if (materiais.length === 0) {
            app.showEmpty(container, '📦', 'Nenhum Material', 'Não há registros');
            return;
        }

        container.innerHTML = `
            <div class="grid grid-2">
                ${materiais.map(m => {
                    const alertado = m.quantidade < m.minimo;
                    return `
                        <div class="card" style="border-left: 4px solid ${alertado ? '#ef4444' : '#10b981'}">
                            <div class="card-header">
                                <h3 class="card-title">${FormatUtils.capitalize(m.tipo)}</h3>
                            </div>
                            <div class="card-body">
                                <p><strong>Quantidade:</strong> ${FormatUtils.number(m.quantidade)} ${m.unidade}</p>
                                <p><strong>Mínimo:</strong> ${FormatUtils.number(m.minimo)} ${m.unidade}</p>
                                ${alertado ? `<div class="alert alert-warning">⚠️ Abaixo do mínimo!</div>` : ''}
                            </div>
                            <div class="card-footer">
                                <button class="btn btn-secondary btn-small" onclick="MaterialComponent.edit(${m.id})">✏️</button>
                                <button class="btn btn-danger btn-small" onclick="MaterialComponent.delete(${m.id})">🗑️</button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    },

    openForm(id = null) {
        app.openModal(id ? 'Editar Material' : 'Novo Material', `
            <form id="material-form" class="form">
                <div class="form-group">
                    <label>Tipo *</label>
                    <input type="text" name="tipo" required placeholder="Ex: Cimento, Areia">
                </div>
                <div class="form-group">
                    <label>Quantidade *</label>
                    <input type="number" name="quantidade" required min="0" step="0.01">
                </div>
                <div class="form-group">
                    <label>Unidade *</label>
                    <input type="text" name="unidade" required placeholder="kg, L, m3">
                </div>
                <div class="form-group">
                    <label>Quantidade Mínima *</label>
                    <input type="number" name="minimo" required min="0" step="0.01">
                </div>
                <div class="btn-group">
                    <button type="submit" class="btn btn-primary">💾 Salvar</button>
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">❌ Cancelar</button>
                </div>
            </form>
        `);
    },

    async edit(id) {
        try {
            const m = await api.getMaterialById(id);
            this.openForm(id);
            const form = document.getElementById('material-form');
            Object.keys(m).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                if (input) input.value = m[key];
            });
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                await api.updateMaterial(id, Object.fromEntries(new FormData(form)));
                app.closeModal();
                app.showToast('Atualizado!', 'success');
                await this.render();
            });
        } catch (error) {
            app.showToast('Erro: ' + error.message, 'error');
        }
    },

    async delete(id) {
        if (confirm('Deletar?')) {
            await api.deleteMaterial(id);
            app.showToast('Deletado!', 'success');
            await this.render();
        }
    }
};

// ================================
// COMPONENTE: RELATÓRIOS
// ================================

const RelatoriosComponent = {
    async render() {
        const container = document.getElementById('relatorios-container');
        
        container.innerHTML = `
            <h2>📈 Relatórios</h2>

            <div class="filter-bar">
                <div class="form-row">
                    <input type="date" id="rel-inicio" value="${DateUtils.firstDayOfMonth()}">
                    <input type="date" id="rel-fim" value="${DateUtils.today()}">
                    <button class="btn btn-primary" onclick="RelatoriosComponent.loadReports()">📊 Gerar Relatórios</button>
                </div>
            </div>

            <div id="relatorios-content"></div>
        `;

        await this.loadReports();
    },

    async loadReports() {
        const inicio = document.getElementById('rel-inicio').value;
        const fim = document.getElementById('rel-fim').value;
        const container = document.getElementById('relatorios-content');

        app.showLoading(container);

        try {
            const [resumoPresenca, resumoProducao, resumoPeriodo] = await Promise.all([
                api.getResumoPresenca(inicio, fim),
                api.getResumoProducao(inicio, fim),
                api.getResumoPeriodo(inicio, fim)
            ]);

            container.innerHTML = `
                <div class="grid grid-2">
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">👥 Resumo de Presença</h3>
                        </div>
                        <div class="card-body">
                            <p><strong>Presentes:</strong> ${resumoPresenca.totalPresentes || 0}</p>
                            <p><strong>Faltas:</strong> ${resumoPresenca.totalFaltas || 0}</p>
                            <p><strong>Atestados:</strong> ${resumoPresenca.totalAtestados || 0}</p>
                            <p><strong>Férias:</strong> ${resumoPresenca.totalFerias || 0}</p>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">🧱 Resumo de Produção</h3>
                        </div>
                        <div class="card-body">
                            <p><strong>Total:</strong> ${FormatUtils.number(resumoProducao.totalProducao || 0)} unidades</p>
                            ${resumoProducao.producaoPorTurno ? Object.entries(resumoProducao.producaoPorTurno).map(([turno, qty]) => 
                                `<p><strong>${FormatUtils.capitalize(turno)}:</strong> ${FormatUtils.number(qty)}</p>`
                            ).join('') : ''}
                        </div>
                    </div>
                </div>
            `;

        } catch (error) {
            app.showError(container, `Erro: ${error.message}`);
        }
    }
};

// Listeners globais para formulários
document.addEventListener('submit', async (e) => {
    if (e.target.id === 'clima-form') {
        e.preventDefault();
        await api.createClima(Object.fromEntries(new FormData(e.target)));
        app.closeModal();
        app.showToast('Criado!', 'success');
        await ClimaComponent.render();
    } else if (e.target.id === 'manutencao-form') {
        e.preventDefault();
        await api.createManutencao(Object.fromEntries(new FormData(e.target)));
        app.closeModal();
        app.showToast('Criado!', 'success');
        await ManutencaoComponent.render();
    } else if (e.target.id === 'material-form') {
        e.preventDefault();
        await api.createMaterial(Object.fromEntries(new FormData(e.target)));
        app.closeModal();
        app.showToast('Criado!', 'success');
        await MaterialComponent.render();
    }
});
