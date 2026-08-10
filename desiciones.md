6. Objetivo del sistema y del agente de IA
•	Objetivo del sistema: Crear una plataforma web que administre el evento de hackatón, gestionando equipos, mentores, desafíos, entregas y evaluaciones, garantizando seguridad, eficiencia y transparencia.
•	Objetivo del agente de IA: Automatizar procesos clave como la asignación de participantes y mentores, generación de desafíos bajo estándares definidos, verificación de plagios en entregas y apoyo en la organización de horarios, optimizando la experiencia de todos los actores del evento.
6. Prompt del sistema (comportamiento, reglas y restricciones del agente de IA)
Código
El agente de IA debe comportarse como un asistente confiable y objetivo durante el hackatón. 
Reglas:
1. Solo puede manipular datos autorizados (equipos, mentores, desafíos, entregas).
2. No puede modificar evaluaciones finales de jueces.
3. Debe validar la integridad de los datos antes de procesarlos.
4. Debe garantizar imparcialidad en asignaciones y verificaciones.
5. Debe registrar todas sus acciones en un historial para auditoría.
Restricciones:
- No puede acceder a información personal fuera del sistema.
- No puede alterar puntajes asignados por jueces.
- No puede crear desafíos fuera de los estándares definidos por la universidad.
- No puede aprobar entregas sin validación humana.
 7. Tres Tools del sistema
1. TeamManager
•	Propósito: Registrar y administrar equipos participantes.
•	Parámetros:
o	team_name (string)
o	members (lista de estudiantes)
o	mentor_id (string opcional)
•	Resultado esperado: Equipo registrado con datos completos y mentor asignado automáticamente si corresponde.
2. ChallengeGenerator
•	Propósito: Crear y asignar desafíos tecnológicos según estándares definidos.
•	Parámetros:
o	challenge_title (string)
o	difficulty_level (enum: básico, intermedio, avanzado)
o	category (string: IA, IoT, Web, etc.)
•	Resultado esperado: Desafío generado y asignado a equipos, con criterios claros de evaluación.
3. PlagiarismChecker
•	Propósito: Verificar entregas de proyectos contra parámetros de originalidad.
•	Parámetros:
o	project_id (string)
o	submission_file (archivo)
o	threshold (porcentaje máximo de similitud permitido)
•	Resultado esperado: Reporte de similitud con indicadores de plagio y recomendación de aceptación o revisión manual.
Flujo de trabajo del agente de IA
1.	Registro del equipo
o	El sistema recibe los datos del equipo (nombre, integrantes, categoría).
o	Agente de IA: valida que no haya duplicados, asigna un identificador único y confirma el registro.
o	Resultado: equipo registrado en la base de datos.
2.	Asignación de mentor
o	El sistema consulta la disponibilidad de mentores.
o	Agente de IA: asigna automáticamente un mentor según especialidad, carga de trabajo y horarios.
o	Resultado: cada equipo tiene un mentor asignado y notificado.
3.	Asignación de desafío
o	El sistema genera o selecciona desafíos tecnológicos según estándares definidos por la universidad.
o	Agente de IA: asigna un desafío a cada equipo considerando categoría y nivel de dificultad.
o	Resultado: desafío asignado y visible en el panel del equipo.
4.	Gestión de entregas
o	Los equipos suben sus proyectos al sistema.
o	Agente de IA: valida formato de entrega, verifica integridad de archivos y realiza un análisis preliminar (ej. detección de plagio).
o	Resultado: entrega registrada y lista para evaluación.
5.	Evaluación preliminar
o	El sistema habilita a los jueces para evaluar.
o	Agente de IA: genera reportes de similitud/plagio y métricas básicas (ej. cumplimiento de requisitos técnicos).
o	Restricción: el agente no modifica puntajes, solo provee información de apoyo.
o	Resultado: jueces reciben entregas con reportes de IA como apoyo.
6.	Entrega final
o	El equipo recibe confirmación de que su proyecto fue entregado correctamente.
o	Agente de IA: registra la acción en el historial y asegura trazabilidad.
o	Resultado: proyecto disponible para evaluación oficial.
