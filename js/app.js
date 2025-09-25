let securityElements = Array.from(
  document.querySelectorAll(".security-item")
).map((securityElem) => {
  return {
    id: securityElem.id,
    iconShow: securityElem.querySelector('i[data-type="show"]'),
    iconCheck: securityElem.querySelector('i[data-type="check"]'),
    text: securityElem.querySelector("p"),
  };
});

const passwordInput = document.getElementById("password");
const strengthFill = document.querySelector(".strength-fill");
const strengthText = document.querySelector(".strength-text");

const checkPasswordRules = (password) => {
  return {
    length: password.length >= 8,
    case: /[a-z]/.test(password) && /[A-Z]/.test(password),
    number: /\d/.test(password),
    special: /[@#$%^&*!]/.test(password),
  };
};

const updateSecurityUI = (password) => {
    let rules = checkPasswordRules(password);
    let passedCount = 0;
    
    securityElements.forEach(securityElem => {
        if (rules[securityElem.id]) {
            securityElem.iconShow.classList.remove("show");
            securityElem.iconShow.classList.add("hidden");

            securityElem.iconCheck.classList.remove("hidden");
            securityElem.iconCheck.classList.add("show");

                
            securityElem.iconCheck.style.color = "lime";
            securityElem.text.style.color = "lime";
            passedCount++;
        } else {
            securityElem.iconShow.classList.remove("hidden");
            securityElem.iconShow.classList.add("show");

            securityElem.iconCheck.classList.remove("show");
            securityElem.iconCheck.classList.add("hidden");

            securityElem.iconCheck.style.color = "#ff6b6b";
            securityElem.text.style.color = "#ff6b6b";
        }

    });
    
    const percent = (passedCount / securityElements.length) * 100;
    strengthFill.style.width = percent + "%";

    if (percent <= 25) {
        strengthText.textContent = "Weak";
        strengthText.className = "strength-text weak";
        strengthFill.className = "strength-fill weak";
    } else if (percent <= 75) {
        strengthText.textContent = "Medium";
        strengthText.className = "strength-text medium";
        strengthFill.className = "strength-fill medium";
    } else {
        strengthText.textContent = "Strong";
        strengthText.className = "strength-text strong";
        strengthFill.className = "strength-fill strong";
    }

};


passwordInput.addEventListener("input", (e) => {
  updateSecurityUI(e.target.value);
});
