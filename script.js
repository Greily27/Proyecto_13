// Seleccionar todos los elementos del acordeón
const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach((item) => {
  const header = item.querySelector(".accordion-header");
  const content = item.querySelector(".accordion-content");

  header.addEventListener("click", () => {
    // Verificar si el item actual está activo
    const isActive = item.classList.contains("active");

    // Cerrar todos los items
    accordionItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove("active");
        const otherContent = otherItem.querySelector(".accordion-content");
        otherContent.style.maxHeight = null;
      }
    });

    // Toggle del item actual
    if (isActive) {
      item.classList.remove("active");
      content.style.maxHeight = null;
    } else {
      item.classList.add("active");
      // Establecer maxHeight al scrollHeight para animación suave
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});

// Ajustar maxHeight en resize para mantener la animación correcta
window.addEventListener("resize", () => {
  accordionItems.forEach((item) => {
    if (item.classList.contains("active")) {
      const content = item.querySelector(".accordion-content");
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});
