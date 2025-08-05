
function login() {
  const input = document.getElementById("loginInput").value;
  if (input) {
    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "block";
  }
}

function sendMessage() {
  const input = document.getElementById("chatInput");
  const chatBox = document.getElementById("chatBox");
  if (input.value.trim() !== "") {
    const msg = document.createElement("div");
    msg.textContent = "Sen: " + input.value;
    chatBox.appendChild(msg);
    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

function initMap() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const map = new google.maps.Map(document.getElementById("map"), {
        center: { lat: position.coords.latitude, lng: position.coords.longitude },
        zoom: 15,
      });
      new google.maps.Marker({
        position: { lat: position.coords.latitude, lng: position.coords.longitude },
        map: map,
        title: "Buradasınız",
      });
    });
  }
}
