// Watch for Gmail's DOM to change until we find the Send button
const observer = new MutationObserver(() => {
  const sendBtn = document.querySelector(".T-I.J-J5-Ji.aoO.v7.T-I-atl.L3");

  if (sendBtn && !sendBtn.dataset.listenerAttached) {
    console.log("Gmail Send button found~ attaching listener! :3");

    sendBtn.addEventListener("click", () => {
      // Inject the font
      const style = document.createElement("style");
      style.textContent = `
      @font-face {
          font-family: 'PerfectoCalligraphy';
          src: url('${chrome.runtime.getURL("PerfectoCalligraphy.ttf")}') format('truetype');
          font-weight: normal;
          font-style: normal;
      }
      `;
      document.head.appendChild(style);

      // Create the popup box
      const myBox = document.createElement("div");
      myBox.style.position = "fixed";
      myBox.style.top = "0";
      myBox.style.left = "0";
      myBox.style.width = "100%";
      myBox.style.height = "100%";
      myBox.style.background = `url('${chrome.runtime.getURL("glitter2.gif")}') center/cover no-repeat`;
      myBox.style.display = "flex";
      myBox.style.alignItems = "center";
      myBox.style.justifyContent = "center";
      myBox.style.zIndex = "9999";
      myBox.style.opacity = "0";
      myBox.style.transition = "opacity 0.5s";
      myBox.style.pointerEvents = "none";

      // Quadrilateral diamond behind the text
      const diamond = document.createElement("div");
      diamond.style.position = "absolute";
      diamond.style.width = "300px"; // adjust size
      diamond.style.height = "300px";
      diamond.style.background = `radial-gradient(circle, rgba(191,0,191,0.6) 0%, rgba(191,0,191,0) 70%)`;
      diamond.style.transform = "rotate(45deg)";
      diamond.style.filter = "blur(30px)"; // glow effect
      diamond.style.zIndex = "1";

      // Fade edges with mask (works in most modern browsers)
      diamond.style.maskImage = "radial-gradient(circle, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)";
      diamond.style.maskRepeat = "no-repeat";
      diamond.style.maskPosition = "center";
      diamond.style.maskSize = "100% 100%";

      myBox.appendChild(diamond);

      // H2 text
      const h2 = document.createElement("h2");
      h2.innerText = "Cunt Served";
      h2.style.color = "#bf00bf";
      h2.style.fontSize = "84px";
      h2.style.fontFamily = "'PerfectoCalligraphy', sans-serif";
      h2.style.textAlign = "center";
      h2.style.zIndex = "2"; // in front of diamond
      myBox.appendChild(h2);

      // Play audio
      const audio = new Audio(chrome.runtime.getURL("hehe.mp3"));
      audio.volume = 0.8;
      audio.play().catch(err => console.log("Audio blocked:", err));

      document.body.appendChild(myBox);

      requestAnimationFrame(() => {
        myBox.style.opacity = "1";
      });

      setTimeout(() => {
        myBox.style.opacity = "0";
        setTimeout(() => {
          myBox.remove();
        }, 500);
      }, 3000);
    });

    // Mark listener as attached so it works multiple times correctly
    sendBtn.dataset.listenerAttached = "true";
  }
});

observer.observe(document.body, { childList: true, subtree: true });
