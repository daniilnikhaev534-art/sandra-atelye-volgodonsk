const DATA = {
  repair: [
    { name: "Подгонка одежды по фигуре", note: "Платья, пиджаки, брюки, юбки — ушивка и корректировка посадки" },
    { name: "Укорачивание и удлинение изделий", note: "Брюки, джинсы (с сохранением фабричного края), рукава, футболки" },
    { name: "Ремонт трикотажа и замена молний", note: "Потайные и разъёмные молнии на куртках, джинсах и платьях" },
    { name: "Штуковка и мелкий ремонт", note: "Восстановление швов, замена подкладки, пришив фурнитуры" }
  ],
  tailor: [
    { name: "Пошив платьев и блузок на заказ", note: "Повседневные, деловые и вечерние модели по вашим меркам" },
    { name: "Пошив костюмов, жакетов и брюк", note: "Индивидуальные лекала, подбор подкладки и примерки" },
    { name: "Пошив юбок и лёгкой верхней одежды", note: "Работаем с костюмными, пальтовыми и натуральными тканями" }
  ],
  home: [
    { name: "Пошив и подшив штор", note: "Обработка боков, низа и пришив шторной ленты" },
    { name: "Постельный и столовый текстиль", note: "Пошив комплектов по нестандартным размерам, скатерти, салфетки" }
  ]
};

const listEl = document.getElementById("service-list");
const taskEl = document.getElementById("f-task");
let selectedService = "Подгонка одежды по фигуре";

function updateTaskText() {
  const extras = Array.from(document.querySelectorAll(".extra-chk"))
    .filter(c => c.checked)
    .map(c => c.value);
  taskEl.value = extras.length ? `${selectedService} (${extras.join(", ")})` : selectedService;
}

function renderTab(tab) {
  listEl.innerHTML = DATA[tab].map(item => `
    <div class="srv-row">
      <div>
        <strong>${item.name}</strong>
        <small>${item.note}</small>
      </div>
      <button type="button" class="pick-btn" data-name="${item.name}">Выбрать</button>
    </div>
  `).join("");
}

document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderTab(btn.dataset.tab);
  });
});

listEl.addEventListener("click", e => {
  const btn = e.target.closest(".pick-btn");
  if (!btn) return;
  selectedService = btn.dataset.name;
  updateTaskText();
  document.getElementById("fitting").scrollIntoView({ behavior: "smooth" });
  document.getElementById("f-name").focus();
});

document.querySelectorAll(".extra-chk").forEach(chk => chk.addEventListener("change", updateTaskText));

const form = document.getElementById("fit-form");
const res = document.getElementById("f-res");
const pre = document.getElementById("f-pre");
const copyBtn = document.getElementById("f-copy");
const statusEl = document.getElementById("f-status");

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("f-name").value.trim();
  const phone = document.getElementById("f-phone").value.trim();
  const task = taskEl.value.trim();
  const agree = document.getElementById("f-agree").checked;
  if (!name || !phone || !task || !agree) {
    res.hidden = false;
    pre.textContent = "Заполните имя, телефон, задачу и подтвердите согласие.";
    return;
  }
  const text = `Запись в Сандра Ателье (Волгодонск)\nИмя: ${name}\nТелефон: ${phone}\nЗадача: ${task}`;
  pre.textContent = text;
  res.hidden = false;
  statusEl.textContent = "";
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(pre.textContent);
    statusEl.textContent = "Скопировано. Можно отправить в MAX/WhatsApp на +7 (919) 870-68-98.";
  } catch { statusEl.textContent = "Выделите текст вручную."; }
});

document.querySelectorAll("[data-modal]").forEach(t => {
  t.addEventListener("click", () => { const m = document.getElementById(t.dataset.modal); if (m) m.hidden = false; });
});
document.querySelectorAll(".modal").forEach(m => {
  m.addEventListener("click", e => { if (e.target === m || e.target.hasAttribute("data-close")) m.hidden = true; });
});

renderTab("repair");
updateTaskText();
