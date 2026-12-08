document.addEventListener("DOMContentLoaded", () => {
  
  // 1. FILTROS SÍ / NO (Pantalla 1: Address screen 2)
  const checkboxes = document.querySelectorAll(".cyan-checkbox");
  checkboxes.forEach((box) => {
    box.addEventListener("change", () => {
      if (box.checked) {
        const [categoria, opcion] = box.name.split("-");
        const opuesto = opcion === "si" ? "no" : "si";
        const boxOpuesto = document.querySelector(`input[name="${categoria}-${opuesto}"]`);
        if (boxOpuesto) boxOpuesto.checked = false;
      }
    });
  });

  // 2. BOTONES DE SELECCIÓN "SI" / "NO" (Pantallas 2 y 3)
  const yesNoRows = document.querySelectorAll(".yes-no-row");
  yesNoRows.forEach((row) => {
    const buttons = row.querySelectorAll(".btn-yn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
      });
    });
  });

  // 3. ÁRBOL DE SELECCIÓN DE ESFUERZO (Pantalla 3: Address screen 4)
  const effortButtons = document.querySelectorAll(".effort-opt");
  effortButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      effortButtons.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });

  // 4. SIMULACIÓN DE BÚSQUEDA DE RUTAS EN CADA PANTALLA
  const screens = document.querySelectorAll(".phone-frame");
  screens.forEach((screen) => {
    const searchBtn = screen.querySelector(".btn-large");
    const voiceBtn = screen.querySelector(".btn-voice");
    const mapBox = screen.querySelector(".map-box");
    const inputs = screen.querySelectorAll(".route-controls .dark-input");

    searchBtn.addEventListener("click", () => {
      const desde = inputs[0].value.trim() || "Ubicación actual";
      const hasta = inputs[1].value.trim();

      if (!hasta) {
        alert("Por favor, ingresa un destino en el campo 'Hasta:'.");
        inputs[1].focus();
        return;
      }

      mapBox.innerHTML = `
        <strong>RUTA CALCULADA</strong>
        <div class="map-route-info">
          Origen: ${desde}<br>
          Destino: ${hasta}
        </div>
      `;
    });

    voiceBtn.addEventListener("click", () => {
      voiceBtn.style.backgroundColor = "#00f0ff";
      mapBox.innerHTML = `
        <strong>🎙️ Escuchando...</strong>
        <div class="map-route-info">Di tu destino para calcular la ruta</div>
      `;

      setTimeout(() => {
        voiceBtn.style.backgroundColor = "#e0e0e0";
        inputs[1].value = "Centro Histórico (Por voz)";
        mapBox.innerHTML = `<span>MAPA</span>`;
      }, 2000);
    });
  });

  // 5. BOTÓN "APLICAR FILTROS" (Pantalla 2: Address screen 3)
  const applyBtn = document.querySelector(".btn-apply");
  if (applyBtn) {
    applyBtn.addEventListener("click", () => {
      const screen2 = applyBtn.closest(".phone-frame");
      const selectedOptions = screen2.querySelectorAll(".btn-yn.selected");
      const otroCaso = screen2.querySelector(".cyan-text-input").value.trim();
      const mapBox = screen2.querySelector(".map-box");

      let resumen = [];
      selectedOptions.forEach((btn, i) => {
        const pregunta = i === 0 ? "Discapacidad" : "Madre con bebé";
        resumen.push(`${pregunta}: ${btn.textContent}`);
      });

      if (otroCaso) resumen.push(`Otro: ${otroCaso}`);

      mapBox.innerHTML = `
        <strong>FILTROS APLICADOS</strong>
        <div class="map-route-info">${resumen.length ? resumen.join(" | ") : "Sin casos especiales"}</div>
      `;
    });
  }

  // 6. AUTO-SELECCIÓN DE IA EN RUTA ECONÓMICA Y SALUDABLE (Pantalla 3)
  const finalYnRow = document.querySelector(".final-yn");
  if (finalYnRow) {
    const siBtn = finalYnRow.querySelector(".si-wrapper .btn-yn");
    const screen3 = finalYnRow.closest(".phone-frame");
    const mapBox = screen3.querySelector(".map-box");

    siBtn.addEventListener("click", () => {
      effortButtons.forEach((b) => b.classList.remove("selected"));
      const medioBtn = Array.from(effortButtons).find((b) => b.textContent.trim() === "medio");
      if (medioBtn) medioBtn.classList.add("selected");

      mapBox.innerHTML = `
        <strong>🤖 IA ACTIVADA</strong>
        <div class="map-route-info">Ruta económica y saludable seleccionada (Esfuerzo: Medio)</div>
      `;
    });
  }

});