const audio = document.getElementById("bgm");
let soundOn = true;

// KHO DỮ LIỆU LỜI CHÚC (Mỗi tên 1 nội dung và BÀI HÁT khác nhau)
const letterData = {
  "173630": { //ple 
    nameDisplay: "Lê Nguyễn Hồng Phượng",
    msg1: "Chúc b luôn xinh đẹp, vui vẻ, luôn thành công và đỗ NV1 nghen 🙌",
    letter1: "Chào ple, từ ngày tu được đi đánh cờ với b thì tu đã biết thêm về b. B là một người rất dễ thương, vui tính, luôn biết cách làm cho mọi người xung quanh cảm thấy thoải mái và vui vẻ. Tu rất vui vì được làm quen và chơi cùng b, mỗi lần gặp b tu đều có những kỷ niệm đáng nhớ và những tràng cười sảng khoái.",
    letter2: "Chừ sắp xa nhau rồi, tu cũng k biết có còn cơ hội được chơi cùng b nữa không, nhưng tu mong rằng dù có đi đâu, làm gì thì b vẫn sẽ luôn giữ được sự dễ thương, vui tính và tốt bụng của mình. Tu tin rằng b sẽ luôn thành công và đạt được những điều tốt đẹp trong cuộc sống, vì b xứng đáng với điều đó.",
    letter3: "P/S: giàu đừng quên tu nghen b😋",
    bgGradient: "linear-gradient(135deg, #ffd6e8, #d6eaff)", 
    // fontFamily: "'GochiHand', cursive", // Bạn có thể tùy chỉnh font riêng ở đây
    textColor: "#c2185b",
    imgSrc: "martin.gif",
    audioSrc: "cortis.mp3"
  },
  "814740": { //Hoài Ân
    nameDisplay: "Hoài Ân",
    msg1: "Thế giới rộng lớn lắm, chúc Ân đi thật xa và mang về thật nhiều chiến công nhé!",
    letter1: "Chuyến tàu ITK12 đã sắp đến ga cuối, tui mong Ân sẽ luôn luôn hạnh phúc, tràn đầy nhiệt huyết và thành công trên chặng đường sắp tới.",
    letter2: "Tuy là năm cuối ni, lớp mình cũng hơi có phần 'nổi loạn', cho tui thay mặt mấy anh em nớ xin lỗi Ân, mong Ân đi chụp kỉ yếu với lớp ngày cuối cho vui.",
    letter3: "Chúc Ân đỗ NV1 nhé🙆",
    bgGradient: "linear-gradient(135deg, #fff9c4, #ffb74d)", 
    // fontFamily: "'Pecita', cursive",
    textColor: "#e65100",
    imgSrc: "faker.gif",
    audioSrc: "music2.mp3"
  },
  "158095": { //Hiếu Hoà
    nameDisplay: "Hiếu Hòa",
    msg1: "“Take pride in how far you’ve come. Have faith in how far you can go. But don’t forget to enjoy the journey.” —Michael Josephson",
    letter1: "3 năm cấp 3 trôi qua nhanh thật, mới đó mà đã sắp phải nói lời chia tay rồi. Chúc Hòa sẽ luôn giữ được sự nhiệt huyết, vui vẻ và nụ cười luôn thường trực trên môi.",
    letter2: "Tuy 3 năm qua tui ít nói chuyện được với Hoà, nhưng mỗi lần có dịp tiếp xúc, tui luôn cảm nhận được sự dễ thương, thân thiện của Hoà. Tui tin rằng dù có đi đâu, làm gì thì Hoà vẫn sẽ luôn giữ được sự dễ thương, thân thiện và tốt bụng của mình. Tui tin rằng Hoà sẽ luôn thành công và đạt được những điều tốt đẹp trong cuộc sống, vì Hoà xứng đáng với điều đó.",
    letter3: "Lê Duy Kiên, chào thân ái và tạm biệt.",
    bgGradient: "linear-gradient(135deg, #cfd8dc, #90a4ae)",
    // fontFamily: "'Purenotes', sans-serif",
    textColor: "#1a237e",
    imgSrc: "goodluck.gif",
    audioSrc: "music2.mp3"
  },
  "393716": { //Khánh Quỳnh
    nameDisplay: "Khánh Quỳnh",
    msg1: "“If you can do what you do best and be happy, you are further along in life than most people.” —Leonardo DiCaprio",
    letter1: "Chúc Khánh Quỳnh luôn luôn hạnh phúc, vui vẻ và thành công trên chặng đường sắp tới nhen🙆",
    letter2: "Tuy ít có dịp chơi chung, nhưng trong mắt Tui, KQ luôn là một người rất dễ mến, luôn luôn tươi cười và mang lại năng lượng tích cực cho mọi người xung quanh.",
    letter3: "Chúc Quỳnh đỗ NV1 nhé🙌",
    bgGradient: "linear-gradient(135deg, #cfd8dc, #90a4ae)",
    // fontFamily: "'GochiHand', cursive",
    textColor: "#004d40 ",
    imgSrc: "faker.gif",
    audioSrc: "music2.mp3"
  }, 
  "701723": { //Hồng Anh
    nameDisplay: "Hồng Anh",
    msg1: "Mong rằng cuộc đời sắp tới của cậu sẽ giống như một dòng điện xoay chiều: dù có lúc thăng lúc trầm, nhưng công suất hạnh phúc tạo ra luôn là cực đại!",
    letter1: "3 năm như 1 giấc mơ, mà đến bây giờ đã là hồi kết. Chúc Hồng Anh luôn luôn vui vẻ, tràn đầy tự tin và thành công trên giảng đường đại học👐",
    letter2: "Tiếc rằng 3 năm qua, nhưng tớ luôn trân trọng sự đồng hành của cậu trong suốt những năm tháng qua. Chúc cậu chặng đường phía trước luôn ngập tràn ánh nắng và sự dịu dàng nhé🙆",
    bgGradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
    // fontFamily: "'Purenotes', sans-serif",
    textColor: "#2c3e50",
    imgSrc: "goodluck.gif",
    audioSrc: "music2.mp3"
  }
};

// ... (Giữ nguyên phần khai báo kho dữ liệu letterData ở trên)

// START APP
function startApp() {
  const nameInput = document.getElementById("user-name").value.trim();
  const nameKey = nameInput.toLowerCase(); 

  // 1. Kiểm tra nếu ô nhập trống
  if (nameInput === "") {
    alert("Vui lòng nhập mã số trước khi bấm nè! 💖");
    return;
  }

  // 2. Kiểm tra nếu tên KHÔNG tồn tại trong kho dữ liệu (letterData)
  if (!letterData[nameKey]) {
    alert("Bạn không có lưu bút, xin vui lòng liên hệ LDK để được thêm vào");
    return; 
  }

  // 3. Nếu mã số hợp lệ, lấy dữ liệu ra
  let data = letterData[nameKey];

  // Thay đổi nội dung text
  document.getElementById("name").innerText = data.nameDisplay ? data.nameDisplay : nameInput;
  document.querySelector(".msg").innerText = data.msg1;
  document.getElementById("letter1").setAttribute("data-text", data.letter1);
  document.getElementById("letter2").setAttribute("data-text", data.letter2);
  document.getElementById("letter3").setAttribute("data-text", data.letter3);

  // Đổi màu nền
  const selectedBg = data.bgGradient ? data.bgGradient : "linear-gradient(135deg, #ffd6e8, #d6eaff)";
  document.body.style.backgroundImage = selectedBg;

  // Đổi ảnh hiển thị tương ứng từng tên
  if (data.imgSrc) {
    document.querySelector(".gif").src = data.imgSrc;
  }

  // Đổi bài hát theo tên người dùng
  if (data.audioSrc) {
    audio.src = data.audioSrc;
  }

  // ---- ĐOẠN CODE ĐỔI FONT CHỮ & MÀU CHỮ ----
  const cardH1 = document.querySelector(".card h1");
  const cardH2 = document.getElementById("name");

  // Xử lý đổi Font
  if (data.fontFamily) {
    if (cardH1) cardH1.style.fontFamily = data.fontFamily;
    if (cardH2) cardH2.style.fontFamily = data.fontFamily;
  } else {
    if (cardH1) cardH1.style.fontFamily = "inherit"; 
    if (cardH2) cardH2.style.fontFamily = "inherit";
  }

  // Xử lý đổi Màu chữ
  if (data.textColor) {
    if (cardH1) cardH1.style.color = data.textColor;
    if (cardH2) cardH2.style.color = data.textColor;
    
    // Đổi màu đồng bộ luôn cho các dòng chữ p trong tấm thiệp card để hợp với nền
    const cardParagraphs = document.querySelectorAll(".card p");
    cardParagraphs.forEach(p => {
      p.style.color = data.textColor;
    });
  } else {
    if (cardH1) cardH1.style.color = "#ff4b9f"; 
    if (cardH2) cardH2.style.color = "#333333";
  }

  // HIỂN THỊ NÚT MUTE TRONG SUỐT
  const soundBtn = document.querySelector(".sound-btn");
  if (soundBtn) {
    soundBtn.style.display = "block"; 
    soundBtn.innerText = "🔈"; 
  }

  // Kích hoạt âm thanh và ẩn màn hình bắt đầu
  audio.muted = false;
  audio.play().catch((err)=>{ console.log("Lỗi tự động phát nhạc: ", err) });
  document.getElementById("start-screen").style.display = "none";

  // Bắn pháo hoa lập tức
  fireworks(); 

  // Đợi pháo hoa bắn xong 3.5 giây mới chạy chữ và rơi cánh hoa
  setTimeout(() => {
    startConfetti();         
    startTypingAfterStart(); 
  }, 3500); 

  // Hiện pop-up nhắc nhở lướt xuống khi vào màn hình chính
  const reminder = document.getElementById("scroll-reminder");
  if (reminder) {
    reminder.style.display = "block";
    reminder.style.opacity = "1"; // Đảm bảo thuộc tính hiển thị mượt mà không bị ẩn
  }
} // <-- ĐÂY LÀ DẤU ĐÓNG NGOẶC CỦA HÀM startApp(). Phải đóng tại đây!

// SOUND TOGGLE
function toggleSound(event) {
  soundOn = !soundOn;
  audio.muted = !soundOn;
  event.target.innerText = soundOn ? "🔈" : "🔇";
}

// TYPE EFFECT
function typeWriterWords(id, speed = 180, delay = 0, callback = null) {
  const el = document.getElementById(id);
  const text = el.getAttribute("data-text");
  const words = text.split(" ");
  el.innerHTML = "";

  let i = 0;

  function writeWord() {
    if (i < words.length) {
      const span = document.createElement("span");
      span.className = "smooth-word";
      span.textContent = (i === 0 ? words[i] : " " + words[i]);
      el.appendChild(span);

      setTimeout(() => span.classList.add("show"), 20);

      i++;
      setTimeout(writeWord, speed);
    } else if (callback) {
      setTimeout(callback, 500);
    }
  }

  setTimeout(writeWord, delay);
}

// Chạy luân phiên chữ
function startTypingAfterStart() {
  typeWriterWords("letter1", 160, 0, () => {
    typeWriterWords("letter2", 160, 0, () => {
      typeWriterWords("letter3", 160);
    });
  });
}

// CONFETTI (Cánh hoa rơi)
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let petals = [];
  const petalImg = new Image();
  petalImg.src = "pental.png";

  for (let i = 0; i < 10; i++) {
    petals.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 20 + 16,       
      speedY: Math.random() * 0.8 + 0.3,   
      speedX: Math.random() * 0.4 - 0.2,   
      rot: Math.random() * 360,
      rotSpeed: Math.random() * 0.6 - 0.3, 
      opacity: Math.random() * 0.5 + 0.5   
    });
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot * Math.PI / 180);
    ctx.globalAlpha = p.opacity;

    if (petalImg.complete) {
      ctx.drawImage(petalImg, -p.size / 2, -p.size / 2, p.size, p.size);
    }

    ctx.restore();
  }

  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    petals.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rot += p.rotSpeed;

      if (p.y > canvas.height) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }

      drawPetal(p);
    });

    requestAnimationFrame(update);
  }

  petalImg.onload = update;
}

// Bắn pháo hoa
function fireworks() {
  var duration = 3 * 1000; 
  var animationEnd = Date.now() + duration;
  var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 10000 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  var interval = setInterval(function() {
    var timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    var particleCount = 50 * (timeLeft / duration);
    confetti(Object.assign({}, defaults, { 
      particleCount, 
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
    }));
    confetti(Object.assign({}, defaults, { 
      particleCount, 
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
    }));
  }, 250);
}

// Tự động ẩn pop-up nhắc nhở khi người dùng cuộn chuột xuống (NẰM ĐỘC LẬP BÊN NGOÀI)
window.addEventListener("scroll", function() {
  const reminder = document.getElementById("scroll-reminder");
  if (reminder) {
    if (window.scrollY > 40) {
      reminder.style.opacity = "0";
      setTimeout(() => {
        reminder.style.display = "none";
      }, 500); 
    }
  }
});