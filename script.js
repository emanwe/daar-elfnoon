// ===============================
// DAR AL FNOON - JAVASCRIPT
// ===============================

// الوضع الليلي والنهاري

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("darAlFnoonTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

function updateThemeButton() {
    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "🌙";
        themeToggle.setAttribute("aria-label", "تفعيل الوضع الليلي");
    } else {
        themeToggle.textContent = "☀️";
        themeToggle.setAttribute("aria-label", "تفعيل الوضع النهاري");
    }
}

updateThemeButton();

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    const currentTheme = document.body.classList.contains("light-mode")
        ? "light"
        : "dark";

    localStorage.setItem("darAlFnoonTheme", currentTheme);

    updateThemeButton();

});


// ===============================
// قائمة الموبايل
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";

    menuBtn.setAttribute(
        "aria-expanded",
        isOpen ? "true" : "false"
    );

});


// إغلاق القائمة بعد اختيار أي رابط

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// إغلاق القائمة عند الضغط خارجها

document.addEventListener("click", function (event) {

    if (
        !navbar.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {

        navbar.classList.remove("active");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    }

});

// ===== Arabic / English Translation =====

let currentLanguage = "ar";

const translations = {
  "الرئيسية": "Home",
  "من نحن": "About Us",
  "خدماتنا": "Our Services",
  "أعمالنا": "Our Work",
  "تواصل معنا": "Contact Us",
  "اطلب خدمتنا": "Request Our Service",

  "الإبداع": "Creativity",
  "الجودة": "Quality",
  "التميز": "Excellence",

  "وكالة دار الفنون للدعاية والإعلان": "Dar Al Fnoon Advertising Agency",
  "تحول أفكارك إلى": "We Turn Your Ideas Into",
  "تحوّل أفكارك إلى": "We Turn Your Ideas Into",
  "إبداع يُرى": "Visible Creativity",
  "شاهد أعمالنا": "View Our Work",
  "اكتشف خدماتنا": "Explore Our Services",

  "تعرف علينا": "Get to Know Us",
  "دار الفنون... حيث يبدأ الإبداع": "Dar Al Fnoon... Where Creativity Begins",
  "وكالة دار الفنون للدعاية والإعلان متخصصة في تقديم الحلول الإبداعية في مجال الطباعة والدعاية والإعلان واللوحات والمجسمات":
  "Dar Al Fnoon Advertising Agency specializes in creative solutions in printing, advertising, signage and display structures.",
  "نؤمن أن التفاصيل تصنع الفرق ونسعى دائما لتقديم أعمال تجمع بين الجودة والاحترافية والتميز":
  "We believe details make the difference. We always strive to deliver work combining quality, professionalism and excellence.",

  "ماذا نقدم؟": "What Do We Offer?",
  "ماذا تقدم ؟": "What Do We Offer?",
  "حلول إبداعية متكاملة لجميع احتياجاتك": "Creative Solutions for All Your Needs",
  "خدمات دعاية وإعلان شاملة": "Complete Advertising Services",

  "الطباعة": "Printing",
  "طباعة بنر وفلكس واستيكر وكانفس وحرير": "Banner, flex, sticker, canvas and silk printing",
  "قص الليزر": "Laser Cutting",
  "قص الأسماء وتصميم المجسمات باحترافية": "Professional name cutting and 3D model design",
  "دروع أكريليك": "Acrylic Awards",
  "تصميم وتنفيذ دروع أكريليك مميزة": "Design and production of distinctive acrylic awards",
  "الحروف المضيئة": "Illuminated Letters",
  "تصميم وتنفيذ الحروف والواجهات المضيئة": "Design and production of illuminated letters and facades",
  "اللوحات الإعلانية": "Advertising Signs",
  "جميع أنواع اللوحات الإعلانية والتجارية": "All types of advertising and commercial signs",
  "التابلوهات": "Wall Art",
  "تابلوهات كلاسيك ومودرن بجميع الخامات": "Classic and modern wall art in various materials",
"إبداع دار الفنون": "Dar Al Fnoon Creativity",
"معرض أعمالنا 3D": "3D Portfolio",
"اكتشف مجموعة من أعمالنا وخدماتنا المميزة": "Explore our featured projects and services",

  "إبداعاتنا": "Our Creativity",
  "معرض أعمالنا": "Our Portfolio",
  "شاهد مجموعة من أعمال دار الفنون": "Explore a collection of Dar Al Fnoon projects",

  "يسعدنا استقبال استفساراتكم وطلباتكم": "We are happy to receive your inquiries and requests",
  "تواصل معنا مباشرة": "Contact Us Directly",
  "واتساب": "WhatsApp",
  "اتصل بنا": "Call Us",
  "يسعدنا التواصل معك": "We'd be happy to hear from you",
  "إنستغرام": "Instagram",
  "تابع أحدث أعمالنا": "Follow Our Latest Work",
  "سناب شات": "Snapchat",
  "تابعنا على سناب": "Follow Us on Snapchat",
  "فيسبوك": "Facebook",
  "تابع صفحتنا": "Follow Our Page",
  "موقعنا على الخريطة": "Our Location on the Map",
  "اضغط للوصول إلى دار الفنون": "Click to Find Dar Al Fnoon",

  "الإبداع . الجودة . التميز": "Creativity . Quality . Excellence",
  "الإبداع - الجودة . التميز": "Creativity . Quality . Excellence",
  "تحول أفكارك إلى إبداع يُرى": "Turning Your Ideas Into Visible Creativity",
  "منذ عام 1980 م": "Since 1980",
  "جميع الحقوق محفوظة": "All Rights Reserved"
  
  
};

function toggleLanguage() {
  const button = document.getElementById("langToggle");

  if (!button) return;

  const elements = document.querySelectorAll("body *");

  if (currentLanguage === "ar") {
    elements.forEach(element => {
      if (
        element.children.length === 0 &&
        element.textContent.trim() !== ""
      ) {
        const original = element.textContent.trim();

        if (translations[original]) {
          element.dataset.arabicText = original;
          element.textContent = translations[original];
        }
      }
    });

    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    button.textContent = "العربية";
    currentLanguage = "en";

  } else {
    document.querySelectorAll("[data-arabic-text]").forEach(element => {
      element.textContent = element.dataset.arabicText;
      delete element.dataset.arabicText;
    });

    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    button.textContent = "English";
    currentLanguage = "ar";
    
  }
}
/* ===== معرض دار الفنون 3D - 18 صورة ===== */

const gallery3DImages = [
    { src: "WhatsApp Image 2026-11-17 at 11.14.49 PM.jpeg", title: "عمل من أعمال دار الفنون 1" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.50 PM (1).jpeg", title: "عمل من أعمال دار الفنون 2" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.50 PM (2).jpeg", title: "عمل من أعمال دار الفنون 3" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.50 PM (3).jpeg", title: "عمل من أعمال دار الفنون 4" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.50 PM (4).jpeg", title: "عمل من أعمال دار الفنون 5" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.50 PM (5).jpeg", title: "عمل من أعمال دار الفنون 6" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.50 PM.jpeg", title: "عمل من أعمال دار الفنون 7" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.51 PM (1).jpeg", title: "عمل من أعمال دار الفنون 8" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.51 PM (2).jpeg", title: "عمل من أعمال دار الفنون 9" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.51 PM (3).jpeg", title: "عمل من أعمال دار الفنون 10" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.51 PM (4).jpeg", title: "عمل من أعمال دار الفنون 11" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.51 PM.jpeg", title: "عمل من أعمال دار الفنون 12" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.52 PM (1).jpeg", title: "عمل من أعمال دار الفنون 13" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.53 PM (2).jpeg", title: "عمل من أعمال دار الفنون 14" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.53 PM (3).jpeg", title: "عمل من أعمال دار الفنون 15" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.53 PM.jpeg", title: "عمل من أعمال دار الفنون 16" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.52 PM.jpeg", title: "عمل من أعمال دار الفنون 17" },
    { src: "WhatsApp Image 2026-11-17 at 11.14.53 PM (1).jpeg", title: "عمل من أعمال دار الفنون 18" }
];

const gallery3DImage = document.getElementById("gallery3dImage");
const gallery3DTitle = document.getElementById("gallery3dTitle");
const gallery3DCounter = document.getElementById("gallery3dCounter");
const gallery3DLightbox = document.getElementById("gallery3dLightbox");
const gallery3DZoomImage = document.getElementById("gallery3dZoomImage");

let gallery3DIndex = 0;

function showGallery3DImage(index) {
    gallery3DIndex =
        (index + gallery3DImages.length) % gallery3DImages.length;

    const currentImage = gallery3DImages[gallery3DIndex];

    gallery3DImage.src = currentImage.src;
    gallery3DTitle.textContent = currentImage.title;
    gallery3DCounter.textContent =
        `${gallery3DIndex + 1} / ${gallery3DImages.length}`;
}

document.getElementById("gallery3dNext").addEventListener("click", () => {
    showGallery3DImage(gallery3DIndex + 1);
});

document.getElementById("gallery3dPrev").addEventListener("click", () => {
    showGallery3DImage(gallery3DIndex - 1);
});

document.getElementById("gallery3dZoom").addEventListener("click", () => {
    gallery3DZoomImage.src = gallery3DImages[gallery3DIndex].src;
    gallery3DLightbox.classList.add("active");
});

document.getElementById("gallery3dClose").addEventListener("click", () => {
    gallery3DLightbox.classList.remove("active");
});

gallery3DLightbox.addEventListener("click", (event) => {
    if (event.target === gallery3DLightbox) {
        gallery3DLightbox.classList.remove("active");
    }
});

showGallery3DImage(0);