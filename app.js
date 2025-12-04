// جلب العناصر من الصفحة
var input = document.getElementById("itemInput");
var button = document.getElementById("addBtn");
var list = document.getElementById("itemList");
// عند الضغط على زر إضافة
button.addEventListener("click", function () {
    var text = input.value; // قراءة النص من input
    if (text.trim() === "")
        return; // لو فاضي لا تضيف
    var li = document.createElement("li"); // إنشاء عنصر li
    li.textContent = text; // وضع النص داخله
    list.appendChild(li); // إضافته للقائمة
    input.value = ""; // إفراغ الخانة بعد الإضافة
});
