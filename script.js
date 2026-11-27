// بيانات دخول تجريبية للمشروع التعليمي فقط — لا تستخدم كلمات مرور حقيقية.
const DEMO_USER = "lama";
const DEMO_PASS = "Lamsa2026";

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");
    if (user === DEMO_USER && pass === DEMO_PASS) {
      message.textContent = "تم تسجيل الدخول بنجاح! أهلًا بكِ في لمسة عطر.";
      message.className = "form-message success";
    } else {
      message.textContent = "اسم المستخدم أو كلمة المرور غير صحيحة. جرّبي بيانات الدخول التجريبية الموضحة أسفل النموذج.";
      message.className = "form-message error";
    }
  });
}

const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("newName").value.trim();
    const user = document.getElementById("newUser").value.trim();
    const email = document.getElementById("newEmail").value.trim();
    const pass = document.getElementById("newPass").value;
    const message = document.getElementById("registerMessage");
    if (!name || !user || !email || pass.length < 6) {
      message.textContent = "يرجى التأكد من تعبئة جميع الحقول وأن كلمة المرور 6 أحرف على الأقل.";
      message.className = "form-message error";
      return;
    }
    message.textContent = "تم التحقق من بيانات النموذج بنجاح! هذه نسخة تعليمية ولا تحفظ الحسابات على خادم.";
    message.className = "form-message success";
    registerForm.reset();
  });
}
