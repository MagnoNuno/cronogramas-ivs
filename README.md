# Cronogramas IVS

Página web para os professores do Instituto Vaz Serra gerarem o cronograma anual de uma disciplina no modelo **IMP.IVS.098** (.docx).

O professor escolhe o curso, a turma e a disciplina, indica o horário semanal e o total de horas (ou os módulos), e descarrega o Word. O ficheiro é gerado no próprio browser, por isso nenhum dado sai do computador.

## Regras

- Feriados nacionais calculados automaticamente (os móveis a partir da Páscoa). Feriado municipal da Sertã: 24 de junho.
- O cronograma dá exatamente as horas da disciplina. Se faltarem aulas, prolonga-se para lá do fim do ano letivo (até 31 de julho). Se sobrarem, acaba quando as horas ficam cumpridas.

## Atualização anual (julho, quando sai o despacho do calendário escolar)

1. Em `fonte/src.html`, acrescentar o novo ano letivo ao objeto `CALENDARIOS` (início, fim por ano de escolaridade, interrupções e períodos).
2. Reconstruir a página: `python3 fonte/build.py fonte/src.html fonte/Modelo_IMP.IVS.098.docx index.html`
3. Fazer commit. O GitHub Pages atualiza o link sozinho.
