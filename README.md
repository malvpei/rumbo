# Rumbo

Seguimiento de metas a corto y largo plazo, días en verde/amarillo/rojo, camino por meses, horario por horas, etapas y notas.

Web: https://malvpei.github.io/rumbo/
App para Android: https://github.com/malvpei/rumbo/releases/latest/download/Rumbo.apk

`version.json` dice cuál es la última versión de la web y de la app; las dos se ponen al día con él.

Los datos de cada persona se guardan en su propia fila de Supabase, protegida con reglas de acceso
(solo su cuenta puede leerla o cambiarla). Este repositorio solo contiene la página, nunca datos.
