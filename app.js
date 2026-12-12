
const devices = document.getElementById("devices");

for (let i = 1; i <= 5; i++) {
  devices.innerHTML += `
    <div class="box">
      📱 التلفون ${i}
      <input type="checkbox" checked>
    </div>
  `;
}

function sendMessage() {
  const msg = document.getElementById("message").value;
  document.getElementById("status").innerText =
    "تم تجهيز الرسالة: " + msg;
}

let stream;

async function startShare() {
  try {
    stream = await navigator.mediaDevices.getDisplayMedia({
      video: true
    });

    document.getElementById("preview").srcObject = stream;
  } catch (error) {
    alert("لم يتم بدء بث الشاشة");
  }
}

function stopShare() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }

  document.getElementById("preview").srcObject = null;
}
