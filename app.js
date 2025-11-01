let list = document.querySelector('.slider .list');
let items = document.querySelectorAll('.slider .list .item');
let dots = document.querySelectorAll('.slider .dots li');
let prev = document.getElementById('prev');
let next = document.getElementById('next');

let active = 0;
let lengthitems = items.length - 1;

next.onclick = function() {
    if (active + 1 > lengthitems) {
        active = 0;
    } else {
        active = active + 1;
    }
    reloadslider();
}

prev.onclick = function() {
    if (active - 1 < 0) {
        active = lengthitems;
    } else {
        active = active - 1;
    }
    reloadslider();
}

let autoslide = setInterval(() => { next.click(); }, 3000);

function reloadslider() {
    let checkleft = items[active].offsetLeft;
    list.style.left = -checkleft + 'px';

    let lastactiveDot = document.querySelector('.slider .dots li.active');
    if (lastactiveDot) lastactiveDot.classList.remove('active');
    dots[active].classList.add('active');
}

dots.forEach((li, key) => {
    li.addEventListener('click', function() {
        active = key;
        reloadslider();
    })
})


// foote js artin alipour my naem is space man im the pyizink quantom
document.addEventListener("DOMContentLoaded", function () {
    const languageLinks = document.querySelectorAll(".languages a");
  
    const contentData = {
      de: {
        about: "Über den Laden",
        links: [
          "Startseite",
          "Kunde werden",
          "Über uns",
          "FAQ",
          "Rückgaberecht",
          "Kontakt"
        ],
        language: "Sprache",
        contact: "Kontakt aufnehmen",
        footer: ["Kaufbedingungen", "Sicherheit und Datenschutz", "Newsletter"]
      },
      en: {
        about: "About the store",
        links: [
          "Home",
          "Become a customer",
          "About us",
          "FAQ",
          "Return policy",
          "Contact us"
        ],
        language: "Language",
        contact: "Get in touch",
        footer: ["Terms of purchase", "Security and privacy", "Newsletter"]
      },
      es: {
        about: "Sobre la tienda",
        links: [
          "Inicio",
          "Hazte cliente",
          "Sobre nosotros",
          "Preguntas frecuentes",
          "Política de devoluciones",
          "Contáctenos"
        ],
        language: "idioma",
        contact: "Ponte en contacto",
        footer: ["Términos de compra", "Seguridad y privacidad", "Boletín"]
      },
      fr: {
        about: "À propos du magasin",
        links: [
          "Accueil",
          "Devenir client",
          "À propos de nous",
          "FAQ",
          "Politique de retour",
          "Nous contacter"
        ],
        language: "langue",
        contact: "Entrer en contact",
        footer: [
          "Conditions d'achat",
          "Sécurité et confidentialité",
          "Newsletter"
        ]
      },
      id: {
        about: "Tentang toko",
        links: [
          "Beranda",
          "Menjadi pelanggan",
          "Tentang kami",
          "FAQ",
          "Kebijakan pengembalian",
          "Hubungi kami"
        ],
        language: "bahasa",
        contact: "Hubungi kami",
        footer: ["Syarat pembelian", "Keamanan dan privasi", "Newsletter"]
      },
      it: {
        about: "Informazioni sul negozio",
        links: [
          "Home",
          "Diventa cliente",
          "Chi siamo",
          "FAQ",
          "Politica di reso",
          "Contattaci"
        ],
        language: "lingua",
        contact: "Mettiti in contatto",
        footer: ["Condizioni di acquisto", "Sicurezza e privacy", "Newsletter"]
      },
      nl: {
        about: "Over de winkel",
        links: [
          "Home",
          "Klant worden",
          "Over ons",
          "FAQ",
          "Retourbeleid",
          "Contact"
        ],
        language: "taal",
        contact: "Neem contact op",
        footer: ["Aankoopvoorwaarden", "Veiligheid en privacy", "Nieuwsbrief"]
      },
      pl: {
        about: "O sklepie",
        links: [
          "Strona główna",
          "Zostań klientem",
          "O nas",
          "FAQ",
          "Polityka zwrotów",
          "Skontaktuj się z nami"
        ],
        language: "język",
        contact: "Skontaktuj się",
        footer: ["Warunki zakupu", "Bezpieczeństwo i prywatność", "Newsletter"]
      },
      pt: {
        about: "Sobre a loja",
        links: [
          "Início",
          "Seja um cliente",
          "Sobre nós",
          "FAQ",
          "Política de devolução",
          "Contate-nos"
        ],
        language: "língua",
        contact: "Entre em contato",
        footer: ["Termos de compra", "Segurança e privacidade", "Newsletter"]
      },
      ru: {
        about: "О магазине",
        links: [
          "Главная",
          "Станьте клиентом",
          "О нас",
          "FAQ",
          "Политика возврата",
          "Свяжитесь с нами"
        ],
        language: "язык",
        contact: "Связаться",
        footer: [
          "Условия покупки",
          "Безопасность и конфиденциальность",
          "Рассылка"
        ]
      },
      vi: {
        about: "Về cửa hàng",
        links: [
          "Trang chủ",
          "Trở thành khách hàng",
          "Về chúng tôi",
          "FAQ",
          "Chính sách hoàn trả",
          "Liên hệ với chúng tôi"
        ],
        language: "ngôn ngữ",
        contact: "Liên lạc",
        footer: ["Điều khoản mua hàng", "Bảo mật và quyền riêng tư", "Bản tin"]
      },
      tr: {
        about: "Mağaza hakkında",
        links: [
          "Ana Sayfa",
          "Müşteri olun",
          "Hakkımızda",
          "SSS",
          "İade politikası",
          "Bize ulaşın"
        ],
        language: "dil",
        contact: "İletişime geçin",
        footer: ["Satın alma koşulları", "Güvenlik ve gizlilik", "Bülten"]
      }
    };
  
    function updateContent(language) {
      const aboutHeader = document.querySelector(
        ".footer-column:nth-child(1) h3"
      );
      const linkList = document.querySelectorAll(
        ".footer-column:nth-child(1) ul li a"
      );
      const contactHeader = document.querySelector(
        ".footer-column:nth-child(3) h3"
      );
      const footerLinks = document.querySelectorAll(".footer-bottom a");
      const languageHeader = document.querySelector(
        ".footer-column:nth-child(2) h3"
      );
  
      if (contentData[language]) {
        // Update the 'About the store' section
        aboutHeader.textContent = contentData[language].about;
        linkList.forEach((link, index) => {
          link.textContent = contentData[language].links[index];
        });
  
        // Update the 'Language' section
        languageHeader.textContent = contentData[language].language;
  
        // Update the 'Get in touch' section
        contactHeader.textContent = contentData[language].contact;
  
        // Update the footer links
        footerLinks.forEach((footerLink, index) => {
          footerLink.textContent = contentData[language].footer[index];
        });
      }
    }
  
    languageLinks.forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault(); // Prevent default anchor behavior
  
        // Remove active class from all links
        languageLinks.forEach((l) => l.classList.remove("active"));
  
        // Add active class to the clicked link
        e.target.classList.add("active");
  
        // Update the content based on the selected language
        const selectedLanguage = e.target.dataset.lang;
        updateContent(selectedLanguage);
      });
    });
  
    // Initialize with the default language
    const defaultLanguage = "en";
    updateContent(defaultLanguage);
    document
      .querySelector(`[data-lang="${defaultLanguage}"]`)
      .classList.add("active");
  });
  


// Search filter
const searchInput = document.querySelector(".nav-right input");
const allProducts = document.querySelectorAll(".item-product-carousle, .item-container-best-laptop, .item-container-best-hand-free");
searchInput.addEventListener("keyup", function () {
  const value = this.value.toLowerCase();
  allProducts.forEach(product => {
    const text = product.innerText.toLowerCase();
    product.style.display = text.includes(value) ? "block" : "none";
  });
});

let cart = [];
const cartIcon = document.querySelector(".div-shopping-icon");
const cartBox = document.createElement("div");
cartBox.classList.add("cart-box");
document.body.appendChild(cartBox);

function renderCart() {
  cartBox.innerHTML = "<h3>سبد خرید</h3>";
  if (cart.length === 0) {
    cartBox.innerHTML += "<p>سبد خالی است</p>";
    return;
  }

  let total = 0;

  cart.forEach((item, i) => {
    const priceNum = parseInt(item.price.replace(/[^0-9]/g, "")) || 0;
    total += priceNum;
    cartBox.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}" alt="">
        <span>${item.name}</span>
        <span>${item.price}</span>
        <button onclick="removeFromCart(${i})">✖</button>
      </div>`;
  });

  cartBox.innerHTML += `<div class="cart-total">جمع کل: ${total.toLocaleString()} تومان</div>`;
}

window.removeFromCart = function(i) {
  cart.splice(i, 1);
  renderCart();
};

// اضافه کردن محصول
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", function () {
    const product = this.closest("div");
    const name = product.querySelector("span") ? product.querySelector("span").innerText : "محصول";
    const price = product.querySelector("h4") ? product.querySelector("h4").innerText : "قیمت ندارد";
    const img = product.querySelector("img") ? product.querySelector("img").src : "";
    cart.push({ name, price, img });
    renderCart();
  });
});

// نمایش / مخفی کردن سبد
cartIcon.addEventListener("click", () => {
  cartBox.style.display = cartBox.style.display === "block" ? "none" : "block";
});
