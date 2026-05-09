# Ideas para configurar OpenCode a partir del video de Juanpol DI

## source
- Video: `Vibe Coding con OpenCode Go: alternativa a Claude o Cursor?`
- Canal: Juanpol DI
- URL: https://www.youtube.com/watch?v=-RlY1itovHs
- Intento en `youtube-transcript.io`: el endpoint `/api/transcripts/v2` devolvió `Transcript not available`, con `tracks: []` y sin transcript descargable para este video al momento de la consulta.
- Material accesible real: metadata pública + descripción expandida devuelta por `youtube-transcript.io` en la respuesta de error.

## high-confidence takeaways
1. El ángulo del video es práctico: probar si OpenCode Go puede servir como alternativa real a Claude Code, Cursor o Codex.
2. Para ese tipo de uso, la configuración importa más que la herramienta sola: proveedor, modelo por defecto, modo Plan/Build y contexto del proyecto.
3. OpenCode Go está pensado como opción de bajo costo y acceso estable a modelos abiertos para coding.
4. La descripción expandida del video refuerza cuatro focos concretos: instalación local, prueba comparativa de modelos (Qwen, Minimax, Kimi K2), integración con git/archivos locales y evaluación honesta de límites vs Cursor/Claude Code.

## setup ideas worth applying
### 1) Usar OpenCode Go como proveedor base de trabajo
- Conectar con `/connect`.
- Revisar modelos con `/models`.
- Bueno para tener acceso barato/estable a modelos abiertos sin depender de un solo vendor grande.

### 2) Definir un modelo por defecto y variantes
- Tener un modelo "rápido/barato" para iteración normal.
- Tener un modelo "fuerte" para planificación, debugging difícil o refactors grandes.
- Esto evita usar siempre el modelo caro para tareas simples.

### 3) Separar flujo Plan vs Build
- Plan para diseñar antes de tocar código.
- Build para ejecutar cambios una vez aprobado el enfoque.
- Es especialmente útil en vibe coding para evitar cambios impulsivos o diffs desordenados.

### 4) Correr `/init` en cada repo importante
- Genera `AGENTS.md` con contexto del proyecto.
- Mejora consistencia, convenciones y calidad de los cambios.

### 5) Crear comandos reutilizables
- Ejemplos útiles: `/test`, `/review`, `/commit`, `/explain`, `/ship-check`.
- Esto reduce prompts repetidos y hace más rápido el flujo diario.

### 6) Config global + config por proyecto
- Global para preferencias estables.
- `opencode.json` por proyecto para modelo, permisos y comandos específicos.
- Evita una configuración monolítica que no sirve igual para todos los repos.

## practical recommendation for Tony
Armar una configuración orientada a 3 capas:
1. global: proveedor principal + modelo default + variantes
2. proyecto: `AGENTS.md` + `opencode.json`
3. workflow: Plan primero, Build después, más comandos personalizados

## concrete next step
Si Tony quiere, convertir esto en:
- un `opencode.json` global recomendado,
- una plantilla `.opencode/commands/`, y
- una estrategia de modelos según costo vs calidad.
