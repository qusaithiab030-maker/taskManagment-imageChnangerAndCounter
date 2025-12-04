// جلب العناصر

const img = document.getElementById("myImage") as HTMLImageElement;

const btn = document.getElementById("changeBtn") as HTMLButtonElement;

// عند الضغط على الزر

btn.addEventListener("click", () => {

  img.src = "img2.jpg"; // تغيير مسار الصورة

});
