let messageIndex = 0;

const messages = [
  "Are you sure? 🥺",
  "Really sure?? 😢",
  "Think again 💔",
  "I'll be sad 😭",
  "Last chance 😣",
  "Please?? 🥹"
];

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");

  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = (currentSize * 1.3) + "px";
  yesButton.style.padding = "15px 30px";
}

function handleYesClick() {
  document.body.innerHTML = `
    <div style="
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
      height:100vh;
      background:#0f1c22;
      font-family:sans-serif;
      text-align:center;
      padding:20px;
      color:#ff6b6b;
    ">

      <h1 style="font-size:34px;margin-bottom:20px;">
        Knew you would say yes! 💘
      </h1>

      <img src="lovebear.gif" style="
        width:200px;
        border-radius:12px;
        box-shadow:0 20px 40px rgba(0,0,0,0.3);
      " />

    </div>
  `;
}

