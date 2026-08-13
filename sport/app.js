// let day 
// let date = new Date().getDay()

// switch (date) {
//     case 1:
//     day = "Dushanba"
//     break

//     case 2:
//     day = "Seshanba"
//     break

//     case 3:
//     day = "Chorshanba"
//     break

//     case 4:
//     day = "Payshanba"
//     break

//     case 5:
//     day = "Juma"
//     break

//     case 6:
//     day = "Shanba"
//     break

//     case 7:
//     day = "Yakshanba"
//     break
// }

// document.getElementById("demo").innerHTML = "Today is " + day

// function updateClock() {
//   const now = new Date();
  
//   // Soat, daqiq va soniyalarni olish
//   let hours = now.getHours();
//   let minutes = now.getMinutes();
//   let seconds = now.getSeconds();

//   // Bir xonali sonlar oldiga '0' qo'shish (masalan: 05:05:09)
//   hours = hours < 10 ? '0' + hours : hours;
//   minutes = minutes < 10 ? '0' + minutes : minutes;
//   seconds = seconds < 10 ? '0' + seconds : seconds;

//   // Vaqt matnini shakllantirish
//   const timeString = `${hours}:${minutes}:${seconds}`;

//   // HTML dagi elementga yozish
//   document.getElementById('clock').textContent = timeString;
// }

// // Sahifa yuklanganda darhol soatni ko'rsatish
// updateClock();

// // Har 1 soniyada (1000 ms) funksiyani qayta ishga tushirish
// setInterval(updateClock, 1000);

const monthNames = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"];
const dayNames = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];

// OVOZ TIZIMI (Web Audio API orqali signal chalish)
function playNotificationSound() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Birinchi ovozli signal (bip)
    const osc1 = audioCtx.createOscillator();
    const gain1 = audioCtx.createGain();
    osc1.type = 'sine';
    osc1.frequency.value = 587.33; // D5 notasi
    osc1.connect(gain1);
    gain1.connect(audioCtx.destination);
    
    osc1.start();
    gain1.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.3);
    osc1.stop(audioCtx.currentTime + 0.3);

    // Ikkinchi ovozli signal (bip)
    setTimeout(() => {
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.type = 'sine';
      osc2.frequency.value = 880; // A5 notasi (baland va yoqimli)
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);

      osc2.start();
      gain2.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.5);
      osc2.stop(audioCtx.currentTime + 0.5);
    }, 200);

  } catch (e) {
    console.log("Ovoz ijro etishda xatolik:", e);
  }
}

// 24 SOATLIK RETSEPT VA OQSIL REJIMLARI
const hourlyGuides = {
  0: { badge: "00:00 - Chuqur Uyqu", title: "Tungi Tiklanish", protein: "0g Oqsil", desc: "Uxlash vaqti. Organizmda o'sish gormoni ishlab chiqilmoqda.", recipe: "👨‍🍳 Maslahat: Tunda ovqat yemang va chuqur uxlang.", img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80" },
  1: { badge: "01:00 - Chuqur Uyqu", title: "Mushak Tiklanishi", protein: "0g Oqsil", desc: "Tungi dam olish.", recipe: "👨‍🍳 Maslahat: Uxlashda davom eting.", img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80" },
  2: { badge: "02:00 - Chuqur Uyqu", title: "Tana Hordig'i", protein: "0g Oqsil", desc: "Hordiq chiqarish.", recipe: "👨‍🍳 Maslahat: Uxlashda davom eting.", img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80" },
  3: { badge: "03:00 - Chuqur Uyqu", title: "Tana Hordig'i", protein: "0g Oqsil", desc: "Hordiq chiqarish.", recipe: "👨‍🍳 Maslahat: Uxlashda davom eting.", img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80" },
  4: { badge: "04:00 - Uyqu", title: "Uyg'onishga Tayyorgarlik", protein: "0g Oqsil", desc: "Tana sekin-asta uyg'onmoqda.", recipe: "👨‍🍳 Maslahat: Tinch uyqu.", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80" },

  5: {
    badge: "05:00 - Uyg'onish",
    title: "1 Stakan Iliq Suv",
    protein: "0g Oqsil",
    desc: "Oshqozon-ichak tizimini uyg'otish va modda almashinuvini tezlashtirish.",
    recipe: "👨‍🍳 Tayyorlash: 250ml iliq suvga 2 tomchi limon suvi siqib iching.",
    img: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=600&q=80"
  },
  6: {
    badge: "06:00 - Badantarbiya",
    title: "Yengil Chigil Yozish",
    protein: "0g Oqsil",
    desc: "Bo'g'inlarni qizdirish va qon aylanishini yaxshilash.",
    recipe: "👨‍🍳 Maslahat: 10 minut turnik, brus va yerdan ko'tarilish (otjimaniye) qiling.",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80"
  },
  7: {
    badge: "07:00 - Nonushta",
    title: "Suli Yormasi + Tuxum",
    protein: "~22g Oqsil",
    desc: "Kunga energiya beruvchi eng arzon va foydali nonushta.",
    recipe: "👨‍🍳 Retsept: 3 ta tuxumni qaynatib oling (2 tasining faqat oqini yeng). Suli yormasini issiq suvda 5 minut bo'ktirib yeng.",
    img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80"
  },
  8: {
    badge: "08:00 - Ishga Tayyorgarlik",
    title: "Konteyner (Tuguncha) Tayyorlash",
    protein: "0g Oqsil",
    desc: "Ishda ko'cha ovqatini yemaslik uchun yegunizni o'zingiz bilan oling.",
    recipe: "👨‍🍳 Maslahat: Qaynatilgan tuxum va yeryong'oqni idishga solib ishga olib keting.",
    img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80"
  },
  9: {
    badge: "09:00 - Ish Soati",
    title: "Suv Balansini Saqlash",
    protein: "0g Oqsil",
    desc: "Ish orasida miya va tana yaxshi ishlashi uchun suv ichib turing.",
    recipe: "👨‍🍳 Maslahat: Stolingizga 1L suv idishi qo'yib oling.",
    img: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=600&q=80"
  },
  10: {
    badge: "10:00 - Ishdagi Tamaddi",
    title: "Yeryong'oq (Araxis)",
    protein: "~12g Oqsil",
    desc: "Yeryong'oq — eng hamyonbop oqsil va foydali yog' manbai.",
    recipe: "👨‍🍳 Tayyorlash: Bir kaft (50g) qovurilgan yeryong'oq yeb oling.",
    img: "https://images.unsplash.com/photo-1606923829579-0cb981a82490?auto=format&fit=crop&w=600&q=80"
  },
  11: {
    badge: "11:00 - Chigil Yozish",
    title: "Piyoda Yurish",
    protein: "0g Oqsil",
    desc: "Uzoq o'tirgandan so'ng bel va oyoqlarni yozib olish.",
    recipe: "👨‍🍳 Maslahat: Xona bo'ylab 5 minut aylanib keling.",
    img: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=600&q=80"
  },
  12: {
    badge: "12:00 - Asosiy Tushlik",
    title: "Tovuq Ko'kragi + Guruch",
    protein: "~35g Oqsil",
    desc: "Sportchining eng oqsilli tushligi.",
    recipe: "👨‍🍳 Retsept: 150g tovuq filesini yog'da dimlab pishiring. Yoniga qaynatilgan guruch qo'shing.",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  13: { badge: "13:00 - Hazm Qilish", title: "Sekin Harakat", protein: "0g Oqsil", desc: "Tushlikdan so'ng darhol yatmang.", recipe: "👨‍🍳 Maslahat: Yengil harakatda bo'ling.", img: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=600&q=80" },
  14: { badge: "14:00 - Suv Soati", title: "1 Stakan Suv", protein: "0g Oqsil", desc: "Tetiklikni tiklash.", recipe: "👨‍🍳 Maslahat: Suv iching.", img: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=600&q=80" },

  15: {
    badge: "15:00 - Ikkinchi Tamaddi",
    title: "Kefir yoki Banan",
    protein: "~8g Oqsil",
    desc: "Kechki mashg'ulotgacha tana quvvatini ushlab turadi.",
    recipe: "👨‍🍳 Tayyorlash: 1 stakan kefir iching yoki banan yeng.",
    img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80"
  },
  16: { badge: "16:00 - Mashqqa Tayyorgarlik", title: "Tayyorgarlik", protein: "0g Oqsil", desc: "Mashqdan 1 soat oldin ko'p ovqat yemang.", recipe: "👨‍🍳 Maslahat: Ruchka-qog'oz va kiyimlarni tayyorlang.", img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80" },

  17: {
    badge: "17:00 - Mashg'ulot (Workout)",
    title: "Zal / Uy Mashqi",
    protein: "0g Oqsil",
    desc: "Mushaklarni o'stirish va chiniqtirish vaqti.",
    recipe: "👨‍🍳 Mashq: Turnik, brus va gantellar bilan 45 minut shug'ullaning.",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80"
  },
  18: {
    badge: "18:00 - Mashqdan So'ng",
    title: "Tuxum Oqi (Protein Shot)",
    protein: "~15g Oqsil",
    desc: "Mashqdan so'ng mushaklarni tiklash uchun tez oqsil.",
    recipe: "👨‍🍳 Tayyorlash: 3-4 ta qaynatilgan tuxumning faqat oqini yeng.",
    img: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=600&q=80"
  },
  19: {
    badge: "19:00 - Kechki Ovqat",
    title: "Mosh / Loviya Manti yoki Dimlama",
    protein: "~20g Oqsil",
    desc: "O'simlik oqsili va oshqozonga yengil ovqat.",
    recipe: "👨‍🍳 Retsept: Mosh yoki loviyani sabzavotlar bilan dimlab pishiring.",
    img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80"
  },
  20: { badge: "20:00 - Toza Havo", title: "Sayr Qilish", protein: "0g Oqsil", desc: "Hazm va uyqu uchun yurish.", recipe: "👨‍🍳 Maslahat: 20 minut toza havoda aylaning.", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
  21: { badge: "21:00 - Relaks", title: "Dam Olish", protein: "0g Oqsil", desc: "Ekran vaqtini kamaytiring.", recipe: "👨‍🍳 Maslahat: Kitob o'qing.", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80" },

  22: {
    badge: "22:00 - Tungi Oqsil (Kazein)",
    title: "Yog'siz Tvorog",
    protein: "~25g Oqsil",
    desc: "Tvorogdagi Kazein tun bo'yi mushaklarni o'stiradi.",
    recipe: "👨‍🍳 Retsept: 150g tvorogga 1 qoshiq qatiq va ozgina asal aralashtirib yeng.",
    img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80"
  },
  23: { badge: "23:00 - Uyqu", title: "Uyquga Yotish", protein: "0g Oqsil", desc: "Tungi hordiq va tiklanish.", recipe: "👨‍🍳 Maslahat: Xayrli tun!", img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80" }
};

function updateApp() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // AYNAN SOAT BOSHI BO'LGANDA OVOZLI SIGNAL CHALISH (Masalan: 12:00:00)
  if (minutes === 0 && seconds === 0) {
    playNotificationSound();
  }

  let hStr = hours < 10 ? '0' + hours : hours;
  let mStr = minutes < 10 ? '0' + minutes : minutes;
  let sStr = seconds < 10 ? '0' + seconds : seconds;

  // 1. Soat va Sanani yangilash
  document.getElementById('clock-display').textContent = `${hStr}:${mStr}:${sStr}`;
  document.getElementById('day-display').textContent = dayNames[now.getDay()];
  document.getElementById('date-display').textContent = `${now.getDate()}-${monthNames[now.getMonth()]}, ${now.getFullYear()}`;

  // 2. Kun progressi
  const totalSecondsInDay = 24 * 60 * 60;
  const currentPassedSeconds = (hours * 3600) + (minutes * 60) + seconds;
  const progressPercent = Math.floor((currentPassedSeconds / totalSecondsInDay) * 100);

  document.getElementById('progress-bar').style.width = `${progressPercent}%`;
  document.getElementById('progress-text').textContent = `Kun progressi: ${progressPercent}%`;

  // 3. Maslahatni chiqarish
  const currentGuide = hourlyGuides[hours];

  const greetingEl = document.getElementById('greeting');
  if (hours >= 5 && hours < 11) greetingEl.textContent = "Xayrli tong, Atlet!";
  else if (hours >= 11 && hours < 17) greetingEl.textContent = "Xayrli kun, Atlet!";
  else if (hours >= 17 && hours < 22) greetingEl.textContent = "Xayrli kech, Atlet!";
  else greetingEl.textContent = "Tungi hordiq!";

  document.getElementById('meal-time').textContent = currentGuide.badge;
  document.getElementById('food-title').textContent = currentGuide.title;
  document.getElementById('protein-badge').textContent = currentGuide.protein;
  document.getElementById('food-desc').textContent = currentGuide.desc;
  document.getElementById('food-recipe').textContent = currentGuide.recipe;
  
  const imgEl = document.getElementById('food-img');
  if (imgEl.src !== currentGuide.img) {
    imgEl.src = currentGuide.img;
  }
}

// Har soniyada yangilash
updateApp();
setInterval(updateApp, 1000);