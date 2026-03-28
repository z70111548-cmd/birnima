let arr = ["Olma", "Nok", "Banan", "Gilos"];

console.log("Array uzunligi:", arr.length);
alert("Array uzunligi: " + arr.length);

let tasdiqlash = confirm("Arraydan bitta element o'chirilsinmi?");

if (tasdiqlash) {
    arr.pop(); // oxirgi elementni o'chiradi
    console.log("Element o'chirildi! Yangi array:", arr);
    console.log("Yangi uzunlik:", arr.length);
} else {
    console.log("O'chirish bekor qilindi. Array o'zgarmadi:", arr);
    console.log("Uzunlik:", arr.length);
}