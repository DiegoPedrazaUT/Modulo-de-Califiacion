import { calcularCalificacionFinal } from '../src/calculoDeCalificacion';

describe('calcularCalificacionFinal', () => {
  it('Aprobado (ejemplo del doc): 8.3', () => {
    expect(
      calcularCalificacionFinal(8.5, 9.0, 7.5, 90, 0.3, 0.3, 0.4)
    ).toBe(8.3);
  });

  it('Reprobado por asistencia < 80% ⇒ 5.0', () => {
    expect(
      calcularCalificacionFinal(10, 10, 10, 79, 0.3, 0.3, 0.4)
    ).toBe(5.0);
  });

  it('Reprobado por examen final < 6.0 ⇒ 5.0', () => {
    expect(
      calcularCalificacionFinal(10, 10, 5.9, 100, 0.3, 0.3, 0.4)
    ).toBe(5.0);
  });

  it('Reprobado por cálculo ponderado < 7.0 ⇒ 6.4', () => {
    expect(
      calcularCalificacionFinal(6.0, 6.0, 7.0, 85, 0.3, 0.3, 0.4)
    ).toBe(6.4);
  });

  it('Error por ponderación inválida (suma ≠ 1.0) ⇒ -1.0', () => {
    expect(
      calcularCalificacionFinal(8.0, 8.0, 8.0, 90, 0.3, 0.3, 0.3)
    ).toBe(-1.0);
  });

  it('Error por valor fuera de rango (tareas > 10) ⇒ -1.0', () => {
    expect(
      calcularCalificacionFinal(11.0, 8.0, 8.0, 90, 0.3, 0.3, 0.4)
    ).toBe(-1.0);
  });

  it('Frontera: asistencia = 80% (aprueba reglas) ⇒ 10.0', () => {
    expect(
      calcularCalificacionFinal(10, 10, 10, 80, 0.3, 0.3, 0.4)
    ).toBe(10.0);
  });

  it('Ponderaciones 0.1+0.2+0.7', () => {
    expect(
      calcularCalificacionFinal(10, 10, 10, 100, 0.1, 0.2, 0.7)
    ).toBe(10.0);
  });
});
