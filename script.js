// ============================================================
// CONFIGURACIÓN DE CONEXIÓN AL BACKEND
// ============================================================
// 🔗 PUNTO DE CONEXIÓN: El frontend se conecta al backend 
//    mediante fetch() a la URL del servidor Express.
//    Cambiar esta URL si el backend está en otro puerto/dominio.
// ============================================================

const API_URL = 'http://localhost:3000/api';

// ============================================================
// FUNCIÓN PRINCIPAL PARA LLAMAR A LA API
// ============================================================
async function callAPI(endpoint, method = 'GET', data = null) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        }
    };
    
    if (data) {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        const result = await response.json();
        return result;
    } catch (error) {
        console.error('❌ Error en API:', error);
        return { success: false, error: 'Error de conexión con el servidor' };
    }
}

// ============================================================
// FUNCIONES AUXILIARES
// ============================================================

function showFeedback(elementId, message, type = 'success') {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    el.style.display = 'block';
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    const color = type === 'success' ? '#1f8b4c' : '#b68b00';
    el.innerHTML = `<i class="fas ${icon}" style="color:${color};"></i> ${message}`;
    el.style.borderLeftColor = color;
}

function addToLog(message, isGood = true) {
    const log = document.getElementById('iaLog');
    if (!log) return;
    
    const li = document.createElement('li');
    const icon = isGood ? 'fa-check-circle' : 'fa-exclamation-triangle';
    const color = isGood ? '#1f8b4c' : '#b68b00';
    li.innerHTML = `<i class="fas ${icon}" style="color:${color};"></i> ${message}`;
    log.prepend(li);
    
    // Limitar historial
    if (log.children.length > 10) {
        log.removeChild(log.lastChild);
    }
}

// ============================================================
// 1. REGISTRAR EQUIPO → POST /api/teams
//    Conexión: frontend → backend → MySQL (tabla teams)
// ============================================================
document.getElementById('registerTeamBtn').addEventListener('click', async function() {
    const team_name = document.getElementById('teamName').value.trim();
    const membersInput = document.getElementById('members').value.trim();
    const category = document.getElementById('category').value;
    
    if (!team_name || !membersInput) {
        showFeedback('teamFeedback', '❌ Complete todos los campos.', 'error');
        return;
    }
    
    const members = membersInput.split(',').map(m => m.trim()).filter(m => m);
    
    // 📤 Envía datos al backend
    const result = await callAPI('/teams', 'POST', { 
        team_name, 
        members, 
        category 
    });
    
    if (result.success) {
        showFeedback('teamFeedback', `✅ Equipo "${team_name}" registrado (ID: ${result.teamId})`, 'success');
        addToLog(`Equipo "${team_name}" registrado (ID: ${result.teamId})`, true);
        // Actualizar tabla
        updateTable(team_name);
        // Recargar lista de equipos
        loadTeams();
    } else {
        showFeedback('teamFeedback', `❌ ${result.message || result.error || 'Error desconocido'}`, 'error');
        addToLog(`Error: ${result.message}`, false);
    }
});

// ============================================================
// 2. ASIGNAR MENTOR CON IA → POST /api/mentors/assign
//    Conexión: frontend → backend → MySQL (tablas teams, mentors)
// ============================================================
document.getElementById('autoAssignMentorBtn').addEventListener('click', async function() {
    const teamName = document.getElementById('teamName').value.trim();
    if (!teamName) {
        showFeedback('teamFeedback', '❌ Primero registre un equipo.', 'error');
        return;
    }
    
    // Obtener el ID del equipo desde la base de datos
    const teams = await callAPI('/teams');
    if (!teams || !Array.isArray(teams)) {
        showFeedback('teamFeedback', '❌ Error al obtener equipos.', 'error');
        return;
    }
    
    const team = teams.find(t => t.team_name === teamName);
    if (!team) {
        showFeedback('teamFeedback', '❌ Equipo no encontrado. Regístrelo primero.', 'error');
        return;
    }
    
    // 📤 Envía solicitud de asignación al backend
    const result = await callAPI('/mentors/assign', 'POST', {
        team_id: team.id,
        specialty: document.getElementById('category').value
    });
    
    if (result.success) {
        showFeedback('teamFeedback', `✅ IA asignó mentor: ${result.mentor.name} (${result.mentor.specialty})`, 'success');
        addToLog(`Mentor "${result.mentor.name}" asignado al equipo "${teamName}"`, true);
    } else {
        showFeedback('teamFeedback', `❌ ${result.error || 'Error al asignar mentor'}`, 'error');
        addToLog(`Error al asignar mentor: ${result.error}`, false);
    }
});

// ============================================================
// 3. GENERAR DESAFÍO CON IA → POST /api/ai/generate-challenge
//    Conexión: frontend → backend → MySQL (tabla challenges)
// ============================================================
document.getElementById('generateChallengeBtn').addEventListener('click', async function() {
    const difficulty = document.getElementById('difficultySelect').value;
    const category = document.getElementById('category').value;
    
    // 📤 Envía solicitud al backend
    const result = await callAPI('/ai/generate-challenge', 'POST', {
        title: `Desafío ${category} ${difficulty}`,
        difficulty_level: difficulty,
        category: category
    });
    
    if (result.success) {
        const challenge = result.challenge;
        // Agregar al select
        const select = document.getElementById('challengeSelect');
        const opt = document.createElement('option');
        opt.text = `${challenge.title} (${challenge.difficulty})`;
        opt.value = challenge.title;
        select.add(opt);
        select.value = challenge.title;
        
        showFeedback('deliveryFeedback', `✅ IA generó desafío: "${challenge.title}"`, 'success');
        addToLog(`Desafío generado: "${challenge.title}" (${challenge.difficulty})`, true);
        // Recargar desafíos
        loadChallenges();
    } else {
        showFeedback('deliveryFeedback', `❌ ${result.error || 'Error al generar desafío'}`, 'error');
        addToLog(`Error al generar desafío: ${result.error}`, false);
    }
});

// ============================================================
// 4. SIMULAR ENTREGA → POST /api/submissions
//    Conexión: frontend → backend → MySQL (tabla submissions)
// ============================================================
document.getElementById('submitProjectBtn').addEventListener('click', async function() {
    const teamName = document.getElementById('teamName').value.trim();
    const challengeTitle = document.getElementById('challengeSelect').value;
    
    if (!teamName) {
        showFeedback('deliveryFeedback', '❌ Registre un equipo primero.', 'error');
        return;
    }
    
    // Obtener IDs desde la base de datos
    const [teams, challenges] = await Promise.all([
        callAPI('/teams'),
        callAPI('/challenges')
    ]);
    
    if (!teams || !Array.isArray(teams) || !challenges || !Array.isArray(challenges)) {
        showFeedback('deliveryFeedback', '❌ Error al obtener datos.', 'error');
        return;
    }
    
    const team = teams.find(t => t.team_name === teamName);
    const challenge = challenges.find(c => c.title === challengeTitle);
    
    if (!team || !challenge) {
        showFeedback('deliveryFeedback', '❌ Equipo o desafío no encontrado.', 'error');
        return;
    }
    
    // Simulación: 20% de error de formato
    if (Math.random() < 0.2) {
        showFeedback('deliveryFeedback', '❌ Error: formato incorrecto. Use PDF o ZIP.', 'error');
        addToLog(`Entrega fallida: formato incorrecto para "${teamName}"`, false);
        return;
    }
    
    // 📤 Envía entrega al backend
    const result = await callAPI('/submissions', 'POST', {
        team_challenge_id: team.id, // Simplificado, idealmente usar team_challenge_id
        file_name: 'proyecto.zip',
        file_size: 2048,
        format: 'zip'
    });
    
    if (result.success) {
        showFeedback('deliveryFeedback', `✅ Entrega registrada. Proyecto "${challengeTitle}" recibido.`, 'success');
        addToLog(`Entrega registrada: "${teamName}" - "${challengeTitle}"`, true);
        // Actualizar tabla
        updateSubmissionStatus(teamName);
    } else {
        showFeedback('deliveryFeedback', `❌ ${result.error || 'Error al registrar entrega'}`, 'error');
        addToLog(`Error en entrega: ${result.error}`, false);
    }
});

// ============================================================
// 5. VERIFICAR PLAGIO → POST /api/ai/check-plagiarism
//    Conexión: frontend → backend → MySQL (tabla submissions)
// ============================================================
document.getElementById('plagiarismCheckBtn').addEventListener('click', async function() {
    // Obtener la primera entrega (simulado)
    const submissions = await callAPI('/submissions');
    if (!submissions || !Array.isArray(submissions) || submissions.length === 0) {
        document.getElementById('plagiarismResult').textContent = '⚠️ No hay entregas para verificar.';
        return;
    }
    
    const submission = submissions[0];
    
    // 📤 Envía solicitud de verificación al backend
    const result = await callAPI('/ai/check-plagiarism', 'POST', {
        submission_id: submission.id,
        threshold: 30
    });
    
    if (result.success) {
        const resultSpan = document.getElementById('plagiarismResult');
        resultSpan.innerHTML = `🔍 Similitud: ${result.similarity} · ${result.recommendation}`;
        resultSpan.style.color = result.passed ? '#1f8b4c' : '#b68b00';
        addToLog(`Verificación de plagio: ${result.similarity} similitud - ${result.recommendation}`, result.passed);
    } else {
        document.getElementById('plagiarismResult').textContent = `❌ ${result.error}`;
    }
});

// ============================================================
// FUNCIONES PARA ACTUALIZAR LA INTERFAZ
// ============================================================

function updateTable(teamName) {
    const tbody = document.getElementById('projectTableBody');
    if (tbody.children[0]?.colSpan === 5) {
        tbody.innerHTML = '';
    }
    
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${teamName}</td>
        <td>${document.getElementById('challengeSelect').value || 'Sin asignar'}</td>
        <td><i class="fas fa-clock" style="color:#b68b00;"></i> pendiente</td>
        <td><span class="status-badge warning">registrado</span></td>
        <td>—</td>
    `;
    tbody.prepend(row);
}

function updateSubmissionStatus(teamName) {
    const rows = document.querySelectorAll('#projectTableBody tr');
    for (let row of rows) {
        if (row.cells[0]?.innerText === teamName) {
            row.cells[2].innerHTML = `<i class="fas fa-check-circle" style="color:#1f8b4c;"></i> entregado`;
            row.cells[3].innerHTML = `<span class="status-badge">en revisión</span>`;
            break;
        }
    }
}

// ============================================================
// CARGAR DATOS INICIALES DESDE EL BACKEND
// ============================================================

async function loadTeams() {
    try {
        const teams = await callAPI('/teams');
        if (Array.isArray(teams) && teams.length > 0) {
            const tbody = document.getElementById('projectTableBody');
            tbody.innerHTML = '';
            teams.forEach(team => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${team.team_name}</td>
                    <td>${team.category || 'Sin asignar'}</td>
                    <td><i class="fas fa-clock" style="color:#b68b00;"></i> pendiente</td>
                    <td><span class="status-badge warning">registrado</span></td>
                    <td>—</td>
                `;
                tbody.appendChild(row);
            });
        }
    } catch (error) {
        console.error('Error loading teams:', error);
    }
}

async function loadChallenges() {
    try {
        const challenges = await callAPI('/challenges');
        if (Array.isArray(challenges) && challenges.length > 0) {
            const select = document.getElementById('challengeSelect');
            select.innerHTML = '';
            challenges.forEach(ch => {
                const opt = document.createElement('option');
                opt.text = `${ch.title} (${ch.difficulty_level || 'intermedio'})`;
                opt.value = ch.title;
                select.appendChild(opt);
            });
        }
    } catch (error) {
        console.error('Error loading challenges:', error);
    }
}

async function loadMentors() {
    try {
        const mentors = await callAPI('/mentors');
        console.log('Mentores disponibles:', mentors);
    } catch (error) {
        console.error('Error loading mentors:', error);
    }
}

async function loadAuditLog() {
    try {
        const logs = await callAPI('/ai/audit-log');
        if (Array.isArray(logs) && logs.length > 0) {
            const logEl = document.getElementById('iaLog');
            logEl.innerHTML = '';
            logs.slice(0, 5).forEach(log => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fas fa-check-circle" style="color:#1f8b4c;"></i> ${log.details || log.action_type}`;
                logEl.appendChild(li);
            });
        }
    } catch (error) {
        console.error('Error loading audit log:', error);
    }
}

// Inicializar
async function init() {
    await Promise.all([
        loadTeams(),
        loadChallenges(),
        loadMentors(),
        loadAuditLog()
    ]);
    
    addToLog('🚀 Sistema iniciado · Agente IA conectado al backend', true);
    document.getElementById('connectionStatus').innerHTML = 
        '<i class="fas fa-circle" style="color: #1f8b4c;"></i> Conectado al backend';
}

// Ejecutar al cargar la página
init();