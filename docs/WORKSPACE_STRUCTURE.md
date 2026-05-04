# Workspace structure - personal

## Objetivo
Mantener el contexto activo chico y el estado durable fuera del chat.

## Estructura recomendada
- `MEMORY.md`: memoria duradera y restricciones globales.
- `memory/`: memoria semántica por tema (`preferences.md`, `projects.md`, `ideas.md`, `todos.md`).
- `notes/`: notas operativas y de trabajo por caso o tema.
- `notes/research/`: notas por investigación, comparativas de fuentes e hipótesis.
- `state/`: estado corto y actualizado de tareas activas.
- `reports/research/`: briefs y entregables de investigación.
- `archive/`: material cerrado o viejo que no hace falta releer seguido.
- `scratch/`: borradores temporales y experimentos.
- `skills/`: skills locales futuras si hicieran falta.
- `docs/`: guías del workspace.

## Regla práctica
- Si algo cambia seguido -> `state/`
- Si es una nota de trabajo -> `notes/`
- Si es durable -> `memory/` o `MEMORY.md`
- Si ya terminó -> `archive/`
- Si es temporal -> `scratch/`

## Contexto bajo
Antes de seguir una tarea larga:
1. leer solo el archivo puntual
2. resumir el estado en 5-15 líneas
3. evitar depender del historial completo del chat
