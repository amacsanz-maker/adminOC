# Guía práctica: cuándo usar subagentes vs state/notes/skills en OpenClaw

## Idea central
El contexto activo es caro. No conviene usar el chat como almacenamiento principal.

La regla general es:
- **subagentes** para aislar trabajo exploratorio o paralelo
- **state/** para estado corto y actual de una tarea activa
- **notes/** para detalle operativo o investigación
- **skills** para procedimientos reutilizables
- **memory/** y `MEMORY.md` para lo durable

---

## 1. Cuándo usar subagentes

Usar subagentes cuando:
- la tarea tiene una rama separada y acotada
- hay mucha exploración de archivos, web o alternativas
- querés investigar sin ensuciar el hilo principal
- necesitás trabajo paralelo
- querés que vuelva solo un resultado o resumen

### Ejemplos
- revisar un repo grande para encontrar dónde vive cierta lógica
- comparar 2 o 3 alternativas de implementación
- investigar una fuente o artículo aparte
- auditar otro workspace sin mezclar todo en la sesión principal
- hacer una implementación separada y volver con diff/resumen

### Beneficio
- menos ruido en el contexto principal
- menos `ls`, `find`, `grep`, logs y pruebas intermedias mezcladas con la tarea principal
- mejor foco en decisiones y resultados

---

## 2. Cuándo NO usar subagentes

No hace falta subagente cuando:
- el cambio es chico y directo
- la lectura es puntual
- el archivo ya está identificado
- no hay exploración amplia
- coordinar otro hilo agrega más fricción que valor

### Ejemplos
- editar un archivo corto
- responder una pregunta concreta sobre un documento puntual
- hacer una corrección pequeña
- leer una config específica ya localizada

---

## 3. Cuándo usar `state/`

Usar `state/` para:
- estado corto y vivo de tareas activas
- handoffs compactos
- continuidad entre sesiones
- resúmenes de 5 a 15 líneas

### Qué guardar en `state/active/<caso>.md`
- objetivo
- estado actual
- hechos clave
- decisiones tomadas
- próximos pasos
- referencias

### Regla
Si querés continuar luego sin depender del chat largo, necesitás `state/`.

---

## 4. Cuándo usar `notes/`

Usar `notes/` cuando hace falta detalle operativo que no conviene meter en memoria ni en el chat.

### Sirve para
- notas por caso
- investigación
- resultados intermedios
- observaciones de debugging
- contexto más largo que el de `state/`

### Regla
- `state/` = corto y vivo
- `notes/` = detalle útil de trabajo

---

## 5. Cuándo usar skills

Usar skills para instrucciones estables y reutilizables.

### Sirven para
- workflows recurrentes
- checklists
- patrones de salida
- procedimientos especializados
- expertise puntual que no querés reexplicar siempre

### No meter en skills
- estado cambiante de una tarea puntual
- historiales largos
- logs
- resultados temporales

### Ejemplos
- `open-case`
- `update-case`
- `close-case`
- `compact-summary`
- skills de GitHub, weather o node-connect

---

## 6. Cuándo usar memoria

Usar `memory/` y `MEMORY.md` solo para lo durable.

### Guardar ahí
- preferencias duraderas
- restricciones
- proyectos de largo plazo
- decisiones importantes reutilizables
- contexto que probablemente vuelva a servir

### No guardar ahí
- logs gigantes
- tareas efímeras
- detalles descartables
- transcript de trabajo

---

## 7. Patrón recomendado

### Para tareas largas
1. crear o actualizar `state/active/<caso>.md`
2. abrir `notes/cases/<caso>.md` si hace falta detalle
3. usar subagente si aparece una rama separada o mucha exploración
4. volver con un resumen corto
5. guardar salida útil en `reports/` si corresponde
6. mover lo cerrado a `archive/`

---

## 8. Regla práctica de decisión

### Preguntas rápidas

**¿La tarea requiere mucha exploración o una rama separada?**  
→ usar subagente

**¿La tarea sigue activa y necesito retomarla luego?**  
→ actualizar `state/`

**¿Necesito guardar detalle operativo o investigación?**  
→ usar `notes/`

**¿Esto es reutilizable para muchos casos futuros?**  
→ convertir en skill

**¿Esto es una preferencia o decisión durable?**  
→ guardar en memoria

---

## 9. Error común a evitar

El error típico es querer resolver todo en el chat.

Eso genera:
- contexto inflado
- pérdida de foco
- peor continuidad
- resets de sesión

La mejor práctica es:
**explorar por separado, resumir, y guardar estado fuera del chat.**

---

## 10. Resumen final

- **subagente** = aislamiento operativo
- **state/** = continuidad compacta
- **notes/** = detalle de trabajo
- **skills** = reutilización
- **memory/** = contexto durable

La combinación de las cinco cosas es lo que realmente mantiene bajo el contexto y hace más escalable el trabajo con agentes.
