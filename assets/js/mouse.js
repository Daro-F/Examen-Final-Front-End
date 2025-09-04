const cursor = document.querySelector(".cursor");

// On écoute les mouvements de souris
document.addEventListener("mousemove", (e) => {
  cursor.style.top = e.clientY + "px";
  cursor.style.left = e.clientX + "px";
});