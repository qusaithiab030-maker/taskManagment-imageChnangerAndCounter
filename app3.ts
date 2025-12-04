// جلب العناصر
const span = document.getElementById("time") as HTMLSpanElement;
const btn = document.getElementById("toggleBtn") as HTMLButtonElement;

let seconds = 0;
let running = true;

// دالة تحديث كل ثانية
const interval = setInterval(() => {
  if (running) {
    seconds++;
    span.textContent = seconds.toString();
  }
}, 1000);

// زر الإيقاف/الاستئناف
btn.addEventListener("click", () => {
  running = !running;

  btn.textContent = running ? "إيقاف" : "استئناف";
});
