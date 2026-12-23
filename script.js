document.addEventListener("DOMContentLoaded", () => {
  const bouquet = document.getElementById("bouquet");
  const messageBox = document.getElementById("messageBox");
  const hintText = document.getElementById("hintText");

  let isOpened = false;

  // বোকে ক্লিক করলে যা হবে
  bouquet.addEventListener("click", () => {
    if (isOpened) return; // একবার খুলে গেলে আর রিপিট হবে না
    isOpened = true;

    // ১. ফুলগুলো ওপরের দিকে উঠবে
    bouquet.classList.add("open");

    // ২. লেখাটি ভেসে উঠবে এবং নিচের হিন্ট মুছে যাবে
    messageBox.classList.add("show");
    hintText.classList.add("hide");

    // ৩. চারদিকে তারা (Stars) ছড়িয়ে পড়বে
    createStarBurst();

    // ৪. ব্যাকগ্রাউন্ডে চকচকে তারা তৈরি হবে এবং ক্রমাগত তারা উড়তে থাকবে
    createTwinklingSky();
    setInterval(createFloatingStar, 400);
  });

  // ক্লিক করার সাথে সাথে বোকের ভেতর থেকে তারা বের হওয়ার ফাংশন
  function createStarBurst() {
    const starSymbols = ["✨", "⭐", "🌟", "💫", "💗"];
    const rect = bouquet.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 35; i++) {
      const star = document.createElement("div");
      star.classList.add("star");
      star.innerText = starSymbols[Math.floor(Math.random() * starSymbols.length)];

      // বোকের মাঝখান থেকে শুরু হবে
      star.style.left = `${centerX}px`;
      star.style.top = `${centerY}px`;
      star.style.fontSize = `${Math.random() * 16 + 14}px`;

      // চারদিকে ছড়িয়ে যাওয়ার দূরত্ব
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * 220 + 80;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 60;

      star.style.setProperty("--tx", `${tx}px`);
      star.style.setProperty("--ty", `${ty}px`);
      star.style.animationDuration = `${Math.random() * 1 + 1.2}s`;

      document.body.appendChild(star);

      // অ্যানিমেশন শেষে এলিমেন্ট রিমুভ
      setTimeout(() => {
        star.remove();
      }, 2200);
    }
  }

  // আকাশে স্থির হয়ে মিটমিট করা তারা তৈরি
  function createTwinklingSky() {
    for (let i = 0; i < 40; i++) {
      const dot = document.createElement("div");
      dot.classList.add("bg-twinkle");
      dot.style.left = `${Math.random() * 100}vw`;
      dot.style.top = `${Math.random() * 100}vh`;
      dot.style.animationDelay = `${Math.random() * 2}s`;
      document.body.appendChild(dot);
    }
  }

  // ক্রমাগত নিচ থেকে ওপরে তারা ভেসে যাওয়ার ফাংশন
  function createFloatingStar() {
    const symbols = ["✨", "⭐", "💗", "🌟"];
    const star = document.createElement("div");
    star.classList.add("star");
    star.innerText = symbols[Math.floor(Math.random() * symbols.length)];

    star.style.left = `${Math.random() * 100}vw`;
    star.style.top = `100vh`;
    star.style.fontSize = `${Math.random() * 14 + 12}px`;

    const tx = (Math.random() - 0.5) * 100;
    const ty = -window.innerHeight - 100;

    star.style.setProperty("--tx", `${tx}px`);
    star.style.setProperty("--ty", `${ty}px`);
    star.style.animationDuration = `${Math.random() * 2 + 3.5}s`;

    document.body.appendChild(star);

    setTimeout(() => {
      star.remove();
    }, 5500);
  }
});
