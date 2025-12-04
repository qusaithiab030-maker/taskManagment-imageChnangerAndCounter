// جلب العناصر
var span = document.getElementById("time");
var btn = document.getElementById("toggleBtn");
var seconds = 0;
var running = true;
// دالة تحديث كل ثانية
var interval = setInterval(function () {
    if (running) {
        seconds++;
        span.textContent = seconds.toString();
    }
}, 1000);
// زر الإيقاف/الاستئناف
btn.addEventListener("click", function () {
    running = !running;
    btn.textContent = running ? "إيقاف" : "استئناف";
});
