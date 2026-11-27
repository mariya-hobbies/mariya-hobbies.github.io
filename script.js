// Перша кнопка — привітання
document.getElementById("helloBtn").addEventListener("click", function() {
    alert("Привіт! Рада вітати тебе на моєму сайті!");
});

// Друга кнопка — мої захоплення
document.getElementById("hobbyBtn").addEventListener("click", function() {
    alert("Я люблю танці, музику, читання та творчість!");
});

// Третя кнопка — сюрприз
document.getElementById("surpriseBtn").addEventListener("click", function() {
    alert("Ніколи не переставай мріяти та відкривати для себе щось нове!");
});

// Четверта кнопка — поточна дата
document.getElementById("dateBtn").addEventListener("click", function() {
    let today = new Date();
    let date = today.toLocaleDateString("uk-UA");

    alert("Сьогоднішня дата: " + date);
});