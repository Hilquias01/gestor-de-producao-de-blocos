// ================================
// COMPONENTE: PRODUÇÃO
// ================================

const ProducaoComponent = {
    async render() {
        const container = document.getElementById('producao-container');
        app.showLoading(container);

        try {
            const producoes = await api.getProducoes();

            container.innerHTML = `
                <h2>🧱 Produção</h2>

                <div class="filter-bar">
                    <div class="filter-group">
                        <input type="date" id="filter-data" class="form-control">
                        <select id="filter-turno" class="form-control">
                            <option value="">Todos os Turnos</option>
                            <option value="manhã">Manhã</option>
                            <option value="tarde">Tarde</option>
                            <option value="noite">Noite</option>
                        </select>
                        <button class="btn btn-primary filter-btn" onclick="ProducaoComponent.filterAndRender()">🔍 Filtrar</button>
                        <button class="btn btn-success filter-btn" onclick="ProducaoComponent.openForm()">➕ Novo Registro</button>
                    </div>
                </div>

                <div id="producao-list"></div>
            `;

            this.renderList(producoes, container);
            document.getElementById('filter-turno').addEventListener('change', () => this.filterAndRender());

        } catch (error) {
            app.showError(container, `Erro: ${error.message}`);
        }
    },

    async filterAndRender() {
        try {
            const turno = document.getElementById('filter-turno').value;
            let producoes = await api.getProducoes();

            if (turno) {
                producoes = producoes.filter(p => p.turno === turno);
            }

            const container = document.getElementById('producao-list');
            this.renderList(producoes, container);

        } catch (error) {
            app.showToast('Erro: ' + error.message, 'error');
        }
    },

    renderList(producoes, parent) {
        const container = parent.querySelector('#producao-list') || parent;

        if (producoes.length === 0) {
            app.showEmpty(container, '📭', 'Nenhuma Produção', 'Não há registros de produção');
            return;
        }

        container.innerHTML = `
            <div class="grid grid-2">
                ${producoes.map(p => `
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">${DateUtils.toReadable(p.data)}</h3>
                        </div>
                        <div class="card-body">
                            <p><strong>Quantidade:</strong> ${p.quantidade} unidades</p>
                            <p><strong>Turno:</strong> ${FormatUtils.capitalize(p.turno)}</p>
                            ${p.observacoes ? `<p><strong>Observações:</strong> ${p.observacoes}</p>` : ''}
                        </div>
                        <div class="card-footer">
                            <button class="btn btn-secondary btn-small" onclick="ProducaoComponent.edit(${p.id})">✏️ Editar</button>
                            <button class="btn btn-danger btn-small" onclick="ProducaoComponent.delete(${p.id})">🗑️ Deletar</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    openForm(id = null) {
        const title = id ? 'Editar Produção' : 'Novo Registro de Produção';
        const form = this.renderForm();
        app.openModal(title, form);
    },

    renderForm() {
        return `
            <form id="producao-form" class="form">
                <div class="form-group">
                    <label>Data *</label>
                    <input type="date" name="data" required value="${DateUtils.today()}">
                </div>

                <div class="form-group">
                    <label>Quantidade (unidades) *</label>
                    <input type="number" name="quantidade" required min="0" placeholder="0">
                </div>

                <div class="form-group">
                    <label>Turno *</label>
                    <select name="turno" required>
                        <option value="">Selecione um turno</option>
                        <option value="manhã">Manhã</option>
                        <option value="tarde">Tarde</option>
                        <option value="noite">Noite</option>
                    </select>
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
        `;
    },

    async edit(id) {
        try {
            const producao = await api.getProducaoById(id);
            this.openForm(id);

            const form = document.getElementById('producao-form');
            Object.keys(producao).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                if (input) input.value = producao[key];
            });

            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const data = new FormData(form);
                await api.updateProducao(id, Object.fromEntries(data));
                app.closeModal();
                app.showToast('Atualizado com sucesso!', 'success');
                await this.render();
            });

        } catch (error) {
            app.showToast('Erro: ' + error.message, 'error');
        }
    },

    async delete(id) {
        if (confirm('Deletar este registro?')) {
            try {
                await api.deleteProducao(id);
                app.showToast('Deletado com sucesso!', 'success');
                await this.render();
            } catch (error) {
                app.showToast('Erro: ' + error.message, 'error');
            }
        }
    }
};

// Submit listener
document.addEventListener('click', (e) => {
    if (e.target.textContent?.includes('Novo Registro')) {
        ProducaoComponent.openForm();
        document.getElementById('producao-form')?.addEventListener('submit', async (ev) => {
            ev.preventDefault();
            const data = new FormData(ev.target);
            await api.createProducao(Object.fromEntries(data));
            app.closeModal();
            app.showToast('Criado com sucesso!', 'success');
            await ProducaoComponent.render();
        });
    }
});
