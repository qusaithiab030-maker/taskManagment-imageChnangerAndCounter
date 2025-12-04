// جلب العناصر
var img = document.getElementById("myImage");
var btn = document.getElementById("changeBtn");
// عند الضغط على الزر
btn.addEventListener("click", function () {
    img.src = "img2.jpg"; // تغيير مسار الصورة
});
