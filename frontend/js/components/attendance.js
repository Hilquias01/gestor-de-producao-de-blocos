// ================================
// COMPONENTE: PRESENÇA (ATTENDANCE)
// ================================

const AttendanceComponent = {
    async render() {
        const container = document.getElementById('attendance-container');
        app.showLoading(container);

        try {
            const attendances = await api.getAttendances();

            container.innerHTML = `
                <h2>👷 Presença</h2>

                <!-- Filtros -->
                <div class="filter-bar">
                    <div class="filter-group">
                        <input type="text" id="filter-nome" placeholder="Buscar por nome..." class="form-control">
                        <select id="filter-status" class="form-control">
                            <option value="">Todos os Status</option>
                            <option value="presente">✓ Presente</option>
                            <option value="falta">✗ Falta</option>
                            <option value="atestado">📋 Atestado</option>
                            <option value="férias">🌴 Férias</option>
                        </select>
                        <button class="btn btn-primary filter-btn" onclick="AttendanceComponent.filterAndRender()">🔍 Filtrar</button>
                        <button class="btn btn-success filter-btn" onclick="AttendanceComponent.openForm()">➕ Novo Registro</button>
                    </div>
                </div>

                <!-- Lista de Presenças -->
                <div id="attendance-list"></div>
            `;

            // Renderizar lista
            this.renderList(attendances, container);

            // Listeners
            document.getElementById('filter-nome').addEventListener('keyup', () => this.filterAndRender());
            document.getElementById('filter-status').addEventListener('change', () => this.filterAndRender());

        } catch (error) {
            app.showError(container, `Erro ao carregar presenças: ${error.message}`);
        }
    },

    async filterAndRender() {
        try {
            const nome = document.getElementById('filter-nome').value;
            const status = document.getElementById('filter-status').value;

            let attendances = await api.getAttendances();

            if (nome) {
                attendances = attendances.filter(a => 
                    a.employeeName.toLowerCase().includes(nome.toLowerCase())
                );
            }

            if (status) {
                attendances = attendances.filter(a => a.status === status);
            }

            const container = document.getElementById('attendance-list');
            this.renderList(attendances, container);

        } catch (error) {
            app.showToast('Erro ao filtrar: ' + error.message, 'error');
        }
    },

    renderList(attendances, parent) {
        const container = parent.querySelector('#attendance-list') || parent;

        if (attendances.length === 0) {
            app.showEmpty(container, '📭', 'Nenhuma Presença', 'Não há registros de presença');
            return;
        }

        container.innerHTML = `
            <div class="grid grid-2">
                ${attendances.map(a => `
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">${a.employeeName}</h3>
                        </div>
                        <div class="card-body">
                            <p><strong>Data:</strong> ${DateUtils.toReadable(a.date)}</p>
                            <p><strong>Status:</strong> ${this.getStatusBadge(a.status)}</p>
                            ${a.checkIn ? `<p><strong>Entrada:</strong> ${FormatUtils.time(a.checkIn)}</p>` : ''}
                            ${a.checkOut ? `<p><strong>Saída:</strong> ${FormatUtils.time(a.checkOut)}</p>` : ''}
                            ${a.justification ? `<p><strong>Justificativa:</strong> ${a.justification}</p>` : ''}
                        </div>
                        <div class="card-footer">
                            <button class="btn btn-secondary btn-small" onclick="AttendanceComponent.edit(${a.id})">✏️ Editar</button>
                            <button class="btn btn-danger btn-small" onclick="AttendanceComponent.delete(${a.id})">🗑️ Deletar</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    openForm(id = null) {
        const title = id ? 'Editar Presença' : 'Novo Registro de Presença';
        const form = this.renderForm(id);
        app.openModal(title, form);
    },

    renderForm(id = null) {
        const hoje = DateUtils.today();
        return `
            <form id="attendance-form" class="form">
                <div class="form-group">
                    <label>Data *</label>
                    <input type="date" name="date" required value="${hoje}">
                </div>

                <div class="form-group">
                    <label>Nome do Funcionário *</label>
                    <input type="text" name="employeeName" required placeholder="Ex: João Silva">
                </div>

                <div class="form-group">
                    <label>Hora de Entrada</label>
                    <input type="time" name="checkIn">
                </div>

                <div class="form-group">
                    <label>Hora de Saída</label>
                    <input type="time" name="checkOut">
                </div>

                <div class="form-group">
                    <label>Status *</label>
                    <select name="status" required>
                        <option value="">Selecione um status</option>
                        <option value="presente">✓ Presente</option>
                        <option value="falta">✗ Falta</option>
                        <option value="atestado">📋 Atestado</option>
                        <option value="férias">🌴 Férias</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Justificativa</label>
                    <textarea name="justification" placeholder="Motivo da ausência (se aplicável)"></textarea>
                </div>

                <div class="btn-group">
                    <button type="submit" class="btn btn-primary">💾 Salvar</button>
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">❌ Cancelar</button>
                </div>
            </form>
        `;
    },

    getStatusBadge(status) {
        const colors = {
            'presente': '#10b981',
            'falta': '#ef4444',
            'atestado': '#f59e0b',
            'férias': '#3b82f6'
        };

        const color = colors[status] || '#6b7280';
        const icons = {
            'presente': '✓',
            'falta': '✗',
            'atestado': '📋',
            'férias': '🌴'
        };

        return `<span class="badge" style="background-color: ${color}22; color: ${color}">${icons[status]} ${FormatUtils.capitalize(status)}</span>`;
    },

    async edit(id) {
        try {
            const attendance = await api.getAttendanceById(id);
            this.openForm(id);
            
            // Preencher formulário
            const form = document.getElementById('attendance-form');
            Object.keys(attendance).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                if (input) {
                    input.value = attendance[key];
                }
            });

            // Listener submit
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const data = new FormData(form);
                const obj = Object.fromEntries(data);

                try {
                    await api.updateAttendance(id, obj);
                    app.closeModal();
                    app.showToast('Presença atualizada com sucesso!', 'success');
                    await this.render();
                } catch (error) {
                    app.showToast('Erro ao atualizar: ' + error.message, 'error');
                }
            });

        } catch (error) {
            app.showToast('Erro ao carregar: ' + error.message, 'error');
        }
    },

    async delete(id) {
        if (confirm('Tem certeza que deseja deletar este registro?')) {
            try {
                await api.deleteAttendance(id);
                app.showToast('Presença deletada com sucesso!', 'success');
                await this.render();
            } catch (error) {
                app.showToast('Erro ao deletar: ' + error.message, 'error');
            }
        }
    }
};

// Listener para novo registro
document.addEventListener('click', (e) => {
    if (e.target.textContent?.includes('Novo Registro')) {
        AttendanceComponent.openForm();
        const form = document.getElementById('attendance-form');
        if (form) {
            form.addEventListener('submit', async (ev) => {
                ev.preventDefault();
                const data = new FormData(form);
                const obj = Object.fromEntries(data);

                try {
                    await api.createAttendance(obj);
                    app.closeModal();
                    app.showToast('Presença registrada com sucesso!', 'success');
                    await AttendanceComponent.render();
                } catch (error) {
                    app.showToast('Erro ao registrar: ' + error.message, 'error');
                }
            });
        }
    }
});
