export function calcularCalificacionFinal(
  promedio_tareas: number,
  promedio_quizzes: number,
  calificacion_examen_final: number,
  porcentaje_asistencia: number,
  ponderacion_tareas: number,
  ponderacion_quizzes: number,
  ponderacion_examen_final: number
): number {
  
  const isNum = (v: unknown): v is number =>
    typeof v === "number" && Number.isFinite(v);

  const inRange = (v: number, min: number, max: number) => v >= min && v <= max;

  const entradasValidas =
    isNum(promedio_tareas) &&
    isNum(promedio_quizzes) &&
    isNum(calificacion_examen_final) &&
    isNum(porcentaje_asistencia) &&
    isNum(ponderacion_tareas) &&
    isNum(ponderacion_quizzes) &&
    isNum(ponderacion_examen_final) &&
    inRange(promedio_tareas, 0.0, 10.0) &&
    inRange(promedio_quizzes, 0.0, 10.0) &&
    inRange(calificacion_examen_final, 0.0, 10.0) &&
    Number.isInteger(porcentaje_asistencia) &&
    inRange(porcentaje_asistencia, 0, 100) &&
    inRange(ponderacion_tareas, 0.0, 1.0) &&
    inRange(ponderacion_quizzes, 0.0, 1.0) &&
    inRange(ponderacion_examen_final, 0.0, 1.0);

  if (!entradasValidas) return -1.0;

  const suma = ponderacion_tareas + ponderacion_quizzes + ponderacion_examen_final;
  const EPS = 1e-9; 
  if (Math.abs(suma - 1.0) > EPS) return -1.0;

  if (porcentaje_asistencia < 80) return 5.0;

  if (calificacion_examen_final < 6.0) return 5.0;

  const resultado =
    promedio_tareas * ponderacion_tareas +
    promedio_quizzes * ponderacion_quizzes +
    calificacion_examen_final * ponderacion_examen_final;

  const redondeado = Math.round(resultado * 10) / 10;

  return redondeado;
}
