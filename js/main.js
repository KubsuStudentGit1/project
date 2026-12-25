(function () {
  "use strict";

  var FORM_ENDPOINT = "https://formcarry.com/s/xSUCIWiNMLK";

  var burgerBtn = document.getElementById("burgerBtn");
  var mobileMenu = document.getElementById("mobileMenu");

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", function () {
      var expanded = burgerBtn.getAttribute("aria-expanded") === "true";
      burgerBtn.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll(".mobile-menu__toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sub = btn.nextElementSibling;
        var isOpen = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!isOpen));
        if (sub) {
          sub.hidden = isOpen;
        }
      });
    });
  }

  document.querySelectorAll(".faq__q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = btn.nextElementSibling;
      var isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isOpen));
      if (panel) {
        panel.hidden = isOpen;
      }
    });
  });

  var reviews = [
    {
      text: "Команда оперативно разобралась с узкими местами и перевела обновления на предсказуемый график.",
      author: "Наталья С., руководитель проекта"
    },
    {
      text: "Релизы проходят без простоев, а отчёты по затраченному времени понятны всей команде.",
      author: "Андрей К., технический директор"
    },
    {
      text: "Хорошая дисциплина в задачах и быстрая реакция на инциденты.",
      author: "Мария П., владелец магазина"
    }
  ];
  var reviewIndex = 0;
  var reviewText = document.getElementById("reviewText");
  var reviewAuthor = document.getElementById("reviewAuthor");
  var reviewCounter = document.getElementById("reviewCounter");
  var prevReview = document.getElementById("prevReview");
  var nextReview = document.getElementById("nextReview");

  function renderReview() {
    var item = reviews[reviewIndex];
    if (reviewText) {
      reviewText.textContent = item.text;
    }
    if (reviewAuthor) {
      reviewAuthor.textContent = item.author;
    }
    if (reviewCounter) {
      var num = String(reviewIndex + 1).padStart(2, "0");
      var total = String(reviews.length).padStart(2, "0");
      reviewCounter.textContent = num + " / " + total;
    }
  }

  if (prevReview && nextReview) {
    prevReview.addEventListener("click", function () {
      reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length;
      renderReview();
    });
    nextReview.addEventListener("click", function () {
      reviewIndex = (reviewIndex + 1) % reviews.length;
      renderReview();
    });
  }

  var form = document.getElementById("leadForm");
  var submitBtn = document.getElementById("submitBtn");
  var formStatus = document.getElementById("formStatus");

  if (form && submitBtn && formStatus) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = document.getElementById("nameInput").value.trim();
      var phone = document.getElementById("phoneInput").value.trim();
      var email = document.getElementById("emailInput").value.trim();
      var comment = document.getElementById("commentInput").value.trim();
      var consent = document.getElementById("consentInput").checked;

      var digits = phone.replace(/\D/g, "");
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (name.length < 2) {
        formStatus.textContent = "Введите имя (не меньше 2 символов).";
        return;
      }

      if (digits.length < 10 || digits.length > 15) {
        formStatus.textContent = "Введите корректный номер телефона.";
        return;
      }

      if (!emailOk) {
        formStatus.textContent = "Введите корректный e-mail.";
        return;
      }

      if (!consent) {
        formStatus.textContent = "Подтвердите согласие на обработку данных.";
        return;
      }

      if (!FORM_ENDPOINT) {
        formStatus.textContent = "Локальная проверка прошла. Укажите FORM_ENDPOINT для отправки на сервис.";
        return;
      }

      submitBtn.disabled = true;
      formStatus.textContent = "Отправка...";

      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: name, phone: phone, email: email, comment: comment })
      })
        .then(function (response) {
          return response.json().then(function (data) {
            if (!response.ok || (data && data.code && data.code !== 200)) {
              throw new Error(data && data.message ? data.message : "Ошибка ответа сервера");
            }
            return data;
          });
        })
        .then(function () {
          form.reset();
          formStatus.textContent = "Заявка отправлена.";
        })
        .catch(function (err) {
          console.error("Form error:", err);
          formStatus.textContent = "Не удалось отправить форму. Попробуйте ещё раз.";
        })
        .finally(function () {
          submitBtn.disabled = false;
        });
      });
  }
}());
