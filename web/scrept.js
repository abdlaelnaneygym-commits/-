alert('as')
const correct = "123";
function checkPassword() {
  const passInput = document.getElementById("password");
  const pass = passInput.value;
  const correct = "123";

  if (pass === correct) {

    // شاشة تحميل
    document.body.innerHTML = 
      <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:black;color:white;font-size:20px;">
        ⏳ جاري فتح المفاجأة...
      </div>
    ;

    // بعد التحميل
    setTimeout(() => {
      document.body.innerHTML = 
        <div class="fade" style="text-align:center;padding:20px;color:white;">
          <h1 style="font-size:40px;">💖 علياء 💖</h1>

          <p style="font-size:20px;margin-top:20px;">
            كل سنة وانتي أجمل أعيادي ❤️
          </p>

          <p style="margin-top:15px;color:gray;">
            وجودك في حياتي هو أحلى حاجة حصلتلي ❤️
          </p>

          <div style="margin-top:30px;">
            <p>❤️ بحب ضحكتك</p>
            <p>❤️ بحب طيبتك</p>
            <p>❤️ بحب وجودك</p>
          </div>
        </div>
      ;
    }, 1500);

  } else {
    // اهتزاز لو غلط
    passInput.classList.add("shake");

    setTimeout(() => {
      passInput.classList.remove("shake");
    }, 300);
  }
}