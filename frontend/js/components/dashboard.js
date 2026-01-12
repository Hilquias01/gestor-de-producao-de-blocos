// ================================
// COMPONENTE: DASHBOARD
// ================================

const DashboardComponent = {
    async render() {
        const container = document.getElementById('dashboard-container');
        app.showLoading(container);

        try {
            // Carregar dados do dia
            const hoje = DateUtils.today();
            const [attendances, producoes, climas] = await Promise.all([
                api.getAttendances(),
                api.getProducoes(),
                api.getClimas()
            ]);

            // Filtrar dados de hoje
            const attendancesToday = attendances.filter(a => a.date === hoje);
            const producaesToday = producoes.filter(p => p.data === hoje);
            const climaToday = climas.find(c => c.data === hoje);

            // Contar status
            const presentes = attendancesToday.filter(a => a.status === 'presente').length;
            const faltas = attendancesToday.filter(a => a.status === 'falta').length;
            const atestados = attendancesToday.filter(a => a.status === 'atestado').length;
            const ferias = attendancesToday.filter(a => a.status === 'férias').length;

            // Somar produção
            const producaoTotal = producaesToday.reduce((sum, p) => sum + (p.quantidade || 0), 0);

            // Renderizar
            this.render_dashboard(container, {
                data: DateUtils.toReadable(hoje),
                presentes,
                faltas,
                atestados,
                ferias,
                producaoTotal,
                clima: climaToday,
                attendancesToday,
                producaesToday
            });

        } catch (error) {
            app.showError(container, `Erro ao carregar dashboard: ${error.message}`);
        }
    },

    render_dashboard(container, data) {
        container.innerHTML = `
            <!-- Header do Dashboard -->
            <div class="dashboard-header">
                <h2>${data.data}</h2>
            </div>

            <!-- Cards de Resumo -->
            <div class="grid grid-2">
                <div class="stat-card success">
                    <div class="stat-card-value">${data.presentes}</div>
                    <div class="stat-card-label">✓ Presentes</div>
                </div>

                <div class="stat-card danger">
                    <div class="stat-card-value">${data.faltas}</div>
                    <div class="stat-card-label">✗ Faltas</div>
                </div>

                <div class="stat-card warning">
                    <div class="stat-card-value">${data.atestados}</div>
                    <div class="stat-card-label">📋 Atestados</div>
                </div>

                <div class="stat-card info">
                    <div class="stat-card-value">${data.ferias}</div>
                    <div class="stat-card-label">🌴 Férias</div>
                </div>
            </div>

            <!-- Produção do Dia -->
            <div class="card mt">
                <div class="card-header">
                    <h3 class="card-title">🧱 Produção do Dia</h3>
                    <span class="stat-card-value">${data.producaoTotal} unidades</span>
                </div>
                ${this.render_producao_summary(data.producaesToday)}
            </div>

            <!-- Clima -->
            ${data.clima ? `
                <div class="card mt">
                    <div class="card-header">
                        <h3 class="card-title">🌦️ Clima</h3>
                    </div>
                    <div class="card-body">
                        <p><strong>Manhã:</strong> ${FormatUtils.capitalize(data.clima.condicaoManha)}</p>
                        <p><strong>Tarde:</strong> ${FormatUtils.capitalize(data.clima.condicaoTarde)}</p>
                        ${data.clima.temperatura ? `<p><strong>Temperatura:</strong> ${FormatUtils.number(data.clima.temperatura)}°C</p>` : ''}
                        ${data.clima.observacoes ? `<p><strong>Observações:</strong> ${data.clima.observacoes}</p>` : ''}
                    </div>
                </div>
            ` : ''}

            <!-- Atalhos Rápidos -->
            <div class="card mt">
                <div class="card-header">
                    <h3 class="card-title">⚡ Atalhos Rápidos</h3>
                </div>
                <div class="btn-group">
                    <button class="btn btn-primary btn-large" onclick="app.loadPage('attendance')">
                        📝 Registrar Presença
                    </button>
                    <button class="btn btn-primary btn-large" onclick="app.loadPage('producao')">
                        📦 Registrar Produção
                    </button>
                    <button class="btn btn-primary btn-large" onclick="app.loadPage('clima')">
                        🌡️ Registrar Clima
                    </button>
                </div>
            </div>

            <!-- Últimos Registros de Presença -->
            ${data.attendancesToday.length > 0 ? `
                <div class="card mt">
                    <div class="card-header">
                        <h3 class="card-title">👥 Últimos Registros</h3>
                    </div>
                    <div class="card-body">
                        <ul class="list">
                            ${data.attendancesToday.slice(0, 5).map(a => `
                                <li class="list-item">
                                    <div class="list-item-content">
                                        <div class="list-item-title">${a.employeeName}</div>
                                        <div class="list-item-subtitle">
                                            ${a.checkIn ? `Entrada: ${FormatUtils.time(a.checkIn)}` : 'Sem entrada'}
                                        </div>
                                    </div>
                                    ${this.render_status_badge(a.status)}
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            ` : ''}
        `;
    },

    render_producao_summary(producoes) {
        if (producoes.length === 0) {
            return '<div class="card-body"><p class="text-gray">Nenhuma produção registrada hoje</p></div>';
        }

        const porTurno = {};
        producoes.forEach(p => {
            if (!porTurno[p.turno]) {
                porTurno[p.turno] = 0;
            }
            porTurno[p.turno] += p.quantidade;
        });

        return `
            <div class="card-body">
                <ul class="list">
                    ${Object.entries(porTurno).map(([turno, qtd]) => `
                        <li class="list-item flex-between">
                            <span>${FormatUtils.capitalize(turno)}</span>
                            <strong>${FormatUtils.number(qtd)} unidades</strong>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    },

    render_status_badge(status) {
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

        return `
            <span class="badge" style="background-color: ${color}22; color: ${color}">
                ${icons[status] || '●'} ${FormatUtils.capitalize(status)}
            </span>
        `;
    }
};
