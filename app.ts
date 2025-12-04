// جلب العناصر من الصفحة
const input = document.getElementById("itemInput") as HTMLInputElement;
const button = document.getElementById("addBtn") as HTMLButtonElement;
const list = document.getElementById("itemList") as HTMLUListElement;

// عند الضغط على زر إضافة
button.addEventListener("click", () => {
  const text = input.value; // قراءة النص من input

  if (text.trim() === "") return; // لو فاضي لا تضيف

  const li = document.createElement("li"); // إنشاء عنصر li
  li.textContent = text; // وضع النص داخله

  list.appendChild(li); // إضافته للقائمة

  input.value = ""; // إفراغ الخانة بعد الإضافة
});