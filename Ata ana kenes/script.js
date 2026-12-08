
const adviceData = [
    {
        title: "Бала тәрбиесі",
        text: "1. Балаңызды әрдайым тыңдаңыз және пікірін құрметтеңіз.\n\n2. Оған жақсы үлгі көрсетіңіз. Балалар көбіне ата-анасының іс-әрекетін қайталайды.\n\n3. Баланың жетістігін бағалап, қателіктерін сабырмен түсіндіріңіз.\n\n4. Отбасында сенім мен мейірімділік атмосферасын қалыптастырыңыз."
    },
    {
        title: "Психологиялық қолдау",
        text: "1. Баланың көңіл күйіне назар аударыңыз.\n\n2. Оның сезімдерін жоққа шығармай, түсінуге тырысыңыз.\n\n3. Баламен күнделікті ашық әңгімелесуге уақыт бөліңіз.\n\n4. Қиындық туындаса, мектеп психологының көмегіне жүгініңіз."
    },
    {
        title: "Әлеуметтік-педагогикалық қолдау",
        text: "1. Баланың мектеп өміріне белсенді қатысуына көмектесіңіз.\n\n2. Сынып жетекшісімен тұрақты байланыста болыңыз.\n\n3. Баланың әлеуметтік ортасына және достарына көңіл бөліңіз.\n\n4. Қажет болған жағдайда мектептің әлеуметтік педагогінен кеңес алыңыз."
    },
    {
        title: "Отбасылық құндылықтар",
        text: "1. Отбасында бір-біріңізге құрмет көрсетіңіз.\n\n2. Бірге уақыт өткізуге дағдыланыңыз.\n\n3. Баланы үлкенді сыйлауға және кішіге қамқор болуға үйретіңіз.\n\n4. Отбасылық дәстүрлерді сақтаңыз."
    },
    {
        title: "Цифрлық қауіпсіздік",
        text: "1. Баламен интернеттегі қауіпсіздік ережелерін талқылаңыз.\n\n2. Жеке мәліметтерді бейтаныс адамдарға бермеуді түсіндіріңіз.\n\n3. Күмәнді сілтемелер мен хабарламалардан сақ болуға үйретіңіз.\n\n4. Интернетті қолдану уақытын бірге келісіңіз."
    },
    {
        title: "Оқу мен мотивация",
        text: "1. Баланың оқуына қызығушылық танытыңыз.\n\n2. Үй тапсырмасын орындауға қолайлы жағдай жасаңыз.\n\n3. Баланы басқа балалармен салыстырмаңыз.\n\n4. Еңбегін бағалап, жетістіктерін қолдаңыз."
    }
];

function showAdvice(index) {
    document.getElementById("modalTitle").textContent =
        adviceData[index].title;

    document.getElementById("modalText").textContent =
        adviceData[index].text;

    document.getElementById("adviceModal").style.display = "flex";
}

function closeAdvice() {
    document.getElementById("adviceModal").style.display = "none";
}

document.getElementById("adviceModal").addEventListener("click", function(e) {
    if (e.target === this) {
        closeAdvice();
    }
});

// Кеңестерді іздеу
document.getElementById("searchInput").addEventListener("input", function() {
    let search = this.value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let content = card.textContent.toLowerCase();
        card.style.display = content.includes(search) ? "block" : "none";
    });
});

// Кері байланыс
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("formMessage").textContent =
        "Хабарламаңыз қабылданды! Назар аударғаныңызға рақмет.";

    this.reset();
});