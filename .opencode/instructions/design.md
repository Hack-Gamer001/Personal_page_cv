# Reglas permanentes de UI y agentes (portafolio)

Estas reglas aplican a TODOS los agentes y subagentes, en cada mensaje, aunque no se pida diseño.

1. **Antes de escribir o revisar cualquier UI**, carga las skills `antislop-design` y `frontend-design` (y lee `.opencode/skills/portfolio-redesign/SKILL.md`). El trabajo de UI sin ellas es inválido.
2. El contrato de `antislop-design` es duro: **0 P0** y máximo 0 HIGH sin justificar con evidencia. No hay excepciones por "se ve bonito".
3. Prohibido en este proyecto: acento morado/índigo/violeta sin marca real (aquí no existe), gradientes de texto, navbar glass (`backdrop-blur` sticky), `hover:scale-*`, botones/chips tipo píldora por defecto, emojis como iconos, grid idéntico de 3 tarjetas (icono en cuadro + título + texto), sombras glow, marquesinas infinitas, animaciones decorativas en cada sección, tipografías Inter/Geist como display.
4. No inventes contenido: ni cifras, ni clientes, ni testimonios, ni logos, ni enlaces. Todo sale del repo (`app/sections`, `cv/`) o del usuario. Las métricas contradictorias (6+ vs 4+ años; 30+/50+/15+ sin fuente) se eliminan o se justifican.
5. Español directo y específico. Sin copy de relleno ("apasionado por...", "transformando ideas...").
6. Usa subagentes independientes siempre que toques código o diseño: `code-reviewer`, `typescript-reviewer`, `react-reviewer`, `a11y-architect`, `performance-optimizer`, `seo-specialist`, `e2e-runner`. Un agente no puede aprobar solo su propio cambio.
7. Verifica con evidencia antes de decir "terminado": `npm run type-check`, `npm run lint`, `npm run build`, capturas en navegador y auditoría con PASS/FAIL/N-A/UNVERIFIED. Sin capturas y sin auditoría, no está terminado.
8. Al terminar, deja el puerto 3000 libre (no dejes servidores en segundo plano) y no hagas `git push`.
