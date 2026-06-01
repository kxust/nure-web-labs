document.addEventListener("DOMContentLoaded", function() {

    // 1. ДИНАМІЧНА ПІДСВІТКА АКТИВНОГО МЕНЮ
    var currentPage = window.location.pathname.split("/").pop();
    if (currentPage === "") currentPage = "index.html"; 

    var navLinks = document.querySelectorAll(".nav-menu li a");
    for (var i = 0; i < navLinks.length; i++) {
        if (navLinks[i].getAttribute("href") === currentPage) {
            navLinks[i].style.color = "#FFC107"; 
            navLinks[i].style.textShadow = "0px 0px 8px rgba(255,193,7,0.5)";
        }
    }

    // 2. КНОПКА "ВГОРУ"
    var topBtn = document.createElement("button");
    topBtn.innerHTML = "↑";
    topBtn.id = "backToTop";
    document.body.appendChild(topBtn);

    topBtn.style.position = "fixed";
    topBtn.style.bottom = "30px";
    topBtn.style.right = "30px";
    topBtn.style.display = "none";
    topBtn.style.backgroundColor = "#FFC107";
    topBtn.style.color = "#041E42";
    topBtn.style.border = "none";
    topBtn.style.borderRadius = "50%";
    topBtn.style.width = "50px";
    topBtn.style.height = "50px";
    topBtn.style.fontSize = "24px";
    topBtn.style.cursor = "pointer";
    topBtn.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";

    window.onscroll = function() {
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    };
    topBtn.onclick = function() {
        window.scrollTo({ top: 0, behavior: 'smooth' }); 
    };

    // 3. ОБРОБКА ФОРМИ
    var form = document.getElementById("volunteerForm");
    if (form) { 
        form.onsubmit = function(event) {
            event.preventDefault();
            
            var name = document.getElementById("userName").value;
            
            // Toast Notification
            var toast = document.createElement("div");
            toast.innerHTML = "✅ Дякуємо, " + name + "! Вашу анкету успішно відправлено.";
            
            toast.style.position = "fixed";
            toast.style.top = "20px";
            toast.style.right = "20px";
            toast.style.backgroundColor = "#4CAF50"; // Зелений колір успіху
            toast.style.color = "white";
            toast.style.padding = "15px 25px";
            toast.style.borderRadius = "8px";
            toast.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
            toast.style.zIndex = "1000";
            toast.style.fontFamily = "'Montserrat', sans-serif";
            toast.style.transition = "opacity 0.5s ease-in-out";
            
            document.body.appendChild(toast); // Додаємо на сторінку
            
            form.reset(); // Очищаємо форму

            setTimeout(function() { 
                toast.style.opacity = "0"; 
                setTimeout(function() { toast.remove(); }, 500);
            }, 5000);
        };
    }
});