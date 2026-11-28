const t0 = Date.now();

// имитация тяжёлой инициализации (парсинг большого JSON / тяжёлая либа / расчёты)
function build() {
  let sum = 0;
  for (let i = 0; i < 4_000_000; i++) sum += Math.sqrt(i) * Math.sin(i);
  return sum;
}

export const heavyValue = build(); // ← ВЫПОЛНЯЕТСЯ при импорте модуля
console.log(`[heavyStats] eval took ${Date.now() - t0}ms`);
