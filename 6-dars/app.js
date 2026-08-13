let day 
let date = new Date().getDay()

switch (date) {
    case 1:
    day = "Dushanba"
    break

    case 2:
    day = "Seshanba"
    break

    case 3:
    day = "Chorshanba"
    break

    case 4:
    day = "Payshanba"
    break

    case 5:
    day = "Juma"
    break

    case 6:
    day = "Shanba"
    break

    case 7:
    day = "Yakshanba"
    break
}

document.getElementById("demo").innerHTML = "Today is " + day

function updateClock() {
  const now = new Date();
  
  // Soat, daqiq va soniyalarni olish
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Bir xonali sonlar oldiga '0' qo'shish (masalan: 05:05:09)
  hours = hours < 10 ? '0' + hours : hours;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  seconds = seconds < 10 ? '0' + seconds : seconds;

  // Vaqt matnini shakllantirish
  const timeString = `${hours}:${minutes}:${seconds}`;

  // HTML dagi elementga yozish
  document.getElementById('clock').textContent = timeString;
}

// Sahifa yuklanganda darhol soatni ko'rsatish
updateClock();

// Har 1 soniyada (1000 ms) funksiyani qayta ishga tushirish
setInterval(updateClock, 1000);
