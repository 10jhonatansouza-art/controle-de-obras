const STORAGE_KEY = "controle-de-obras.prototype.v1";

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDaysToDate(dateString, days) {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + days);
  return toDateInputValue(date);
}

function daysUntil(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  const [todayYear, todayMonth, todayDay] = toDateInputValue(new Date()).split("-").map(Number);
  const dueUtc = Date.UTC(year, month - 1, day);
  const todayUtc = Date.UTC(todayYear, todayMonth - 1, todayDay);
  return Math.round((dueUtc - todayUtc) / 86_400_000);
}

function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function demoTimestamp(daysAgo) {
  const date = new Date(`${addDaysToDate(toDateInputValue(new Date()), -daysAgo)}T12:00:00`);
  return date.toISOString();
}

function createDemoMovements() {
  return [
    {
      id: "demo-tool-register-1",
      entityType: "tool",
      toolId: "tool-drill",
      itemName: "Furadeira de impacto",
      itemCode: "FERR-001",
      kind: "Cadastro de ferramenta",
      toLocationId: "depot",
      quantity: 1,
      note: "Inclusão no inventário inicial",
      createdAt: demoTimestamp(28),
    },
    {
      id: "demo-tool-register-2",
      entityType: "tool",
      toolId: "tool-saw",
      itemName: "Serra circular",
      itemCode: "FERR-002",
      kind: "Cadastro de ferramenta",
      toLocationId: "depot",
      quantity: 1,
      note: "Inclusão no inventário inicial",
      createdAt: demoTimestamp(22),
    },
    {
      id: "demo-tool-transfer-2",
      entityType: "tool",
      toolId: "tool-saw",
      itemName: "Serra circular",
      itemCode: "FERR-002",
      kind: "Transferência de ferramenta",
      fromLocationId: "depot",
      toLocationId: "aurora",
      workId: "aurora",
      quantity: 1,
      responsible: "Carlos Lima",
      note: "Enviada para a equipe da obra",
      createdAt: demoTimestamp(3),
    },
    {
      id: "demo-tool-register-3",
      entityType: "tool",
      toolId: "tool-ladder",
      itemName: "Escada extensível",
      itemCode: "FERR-003",
      kind: "Cadastro de ferramenta",
      toLocationId: "depot",
      quantity: 1,
      note: "Inclusão no inventário inicial",
      createdAt: demoTimestamp(16),
    },
    {
      id: "demo-tool-transfer-3",
      entityType: "tool",
      toolId: "tool-ladder",
      itemName: "Escada extensível",
      itemCode: "FERR-003",
      kind: "Transferência de ferramenta",
      fromLocationId: "depot",
      toLocationId: "horizonte",
      workId: "horizonte",
      quantity: 1,
      responsible: "Equipe de pintura",
      note: "Enviada para a equipe da obra",
      createdAt: demoTimestamp(6),
    },
    {
      id: "demo-tool-condition-3",
      entityType: "tool",
      toolId: "tool-ladder",
      itemName: "Escada extensível",
      itemCode: "FERR-003",
      kind: "Condição atualizada",
      fromLocationId: "horizonte",
      toLocationId: "horizonte",
      workId: "horizonte",
      quantity: 1,
      responsible: "Equipe de pintura",
      note: "Precisa de reparo",
      createdAt: demoTimestamp(1),
    },
    {
      id: "demo-tool-register-4",
      entityType: "tool",
      toolId: "tool-level",
      itemName: "Nível a laser",
      itemCode: "FERR-004",
      kind: "Cadastro de ferramenta",
      toLocationId: "depot",
      quantity: 1,
      note: "Inclusão no inventário inicial",
      createdAt: demoTimestamp(9),
    },
    {
      id: "demo-rental-start",
      entityType: "rental",
      rentalId: "rent-betoneira",
      itemName: "Betoneira 400 L",
      kind: "Locação iniciada",
      workId: "aurora",
      quantity: 2,
      supplier: "AlugaFácil",
      note: "Registro inicial da demonstração",
      createdAt: demoTimestamp(14),
    },
  ];
}

function createDemoState() {
  const today = toDateInputValue(new Date());
  return {
    works: [
      { id: "aurora", name: "Residencial Aurora", location: "São Paulo - SP" },
      { id: "horizonte", name: "Edifício Horizonte", location: "Campinas - SP" },
      { id: "centro-logistico", name: "Centro Logístico", location: "Santos - SP" },
    ],
    materials: [
      {
        id: "cimento",
        name: "Cimento CP II 50 kg",
        unit: "saco",
        minimum: 20,
        workIds: ["aurora", "horizonte", "centro-logistico"],
        stockByWork: { aurora: 12, horizonte: 35, "centro-logistico": 8 },
      },
      {
        id: "cabo",
        name: "Cabo flexível 2,5 mm",
        unit: "m",
        minimum: 50,
        workIds: ["aurora", "horizonte"],
        stockByWork: { aurora: 120, horizonte: 32 },
      },
      {
        id: "tubo",
        name: "Tubo PVC 100 mm",
        unit: "barra",
        minimum: 10,
        workIds: ["horizonte", "centro-logistico"],
        stockByWork: { horizonte: 9, "centro-logistico": 18 },
      },
      {
        id: "disco",
        name: "Disco de corte 4,5 pol",
        unit: "un",
        minimum: 10,
        workIds: ["aurora", "centro-logistico"],
        stockByWork: { aurora: 7, "centro-logistico": 12 },
      },
      {
        id: "argamassa",
        name: "Argamassa AC-II 20 kg",
        unit: "saco",
        minimum: 15,
        workIds: ["aurora"],
        stockByWork: { aurora: 18 },
      },
    ],
    movements: createDemoMovements(),
    tools: [
      {
        id: "tool-drill",
        code: "FERR-001",
        name: "Furadeira de impacto",
        serial: "FTI-2048",
        locationId: "depot",
        responsible: "",
        condition: "boa",
      },
      {
        id: "tool-saw",
        code: "FERR-002",
        name: "Serra circular",
        serial: "SC-1972",
        locationId: "aurora",
        responsible: "Carlos Lima",
        condition: "boa",
      },
      {
        id: "tool-ladder",
        code: "FERR-003",
        name: "Escada extensível",
        serial: "",
        locationId: "horizonte",
        responsible: "Equipe de pintura",
        condition: "reparo",
      },
      {
        id: "tool-level",
        code: "FERR-004",
        name: "Nível a laser",
        serial: "NL-608",
        locationId: "depot",
        responsible: "",
        condition: "boa",
      },
    ],
    rentals: [
      {
        id: "rent-betoneira",
        equipment: "Betoneira 400 L",
        quantity: 2,
        supplier: "AlugaFácil",
        workId: "aurora",
        startDate: addDaysToDate(today, -14),
        dueDate: addDaysToDate(today, 2),
        returnedAt: null,
        returnCondition: null,
      },
      {
        id: "rent-andaime",
        equipment: "Andaime tubular",
        quantity: 12,
        supplier: "LocaTudo",
        workId: "horizonte",
        startDate: addDaysToDate(today, -21),
        dueDate: addDaysToDate(today, 4),
        returnedAt: null,
        returnCondition: null,
      },
      {
        id: "rent-plataforma",
        equipment: "Plataforma elevatória",
        quantity: 1,
        supplier: "AlugaFácil",
        workId: "centro-logistico",
        startDate: addDaysToDate(today, -10),
        dueDate: addDaysToDate(today, 15),
        returnedAt: null,
        returnCondition: null,
      },
      {
        id: "rent-compactador",
        equipment: "Compactador de solo",
        quantity: 1,
        supplier: "EquipObra",
        workId: "aurora",
        startDate: addDaysToDate(today, -7),
        dueDate: addDaysToDate(today, 19),
        returnedAt: null,
        returnCondition: null,
      },
    ],
  };
}

function loadDemoState() {
  const storedState = localStorage.getItem(STORAGE_KEY);
  if (storedState === null) {
    const initialState = createDemoState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
    return initialState;
  }

  const parsedState = JSON.parse(storedState);
  if (!Array.isArray(parsedState.works) || !Array.isArray(parsedState.materials) || !Array.isArray(parsedState.movements)) {
    throw new Error("Os dados salvos do protótipo estão inválidos. Restaure a demonstração para recomeçar.");
  }
  if (!Array.isArray(parsedState.rentals)) {
    parsedState.rentals = createDemoState().rentals;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsedState));
  }
  if (!Array.isArray(parsedState.tools)) {
    const demoState = createDemoState();
    parsedState.tools = demoState.tools;
    parsedState.movements = [...parsedState.movements, ...demoState.movements];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsedState));
  }
  return parsedState;
}

let state = loadDemoState();
let selectedWorkId = state.works[0]?.id ?? "";
let selectedMaterialId = "";
let selectedRentalId = "";
let selectedToolId = "";
let toastTimeout;

const today = document.querySelector("#today");
const breadcrumbTitle = document.querySelector("#breadcrumb-title");
const workFilter = document.querySelector("#work-filter");
const rentalSearch = document.querySelector("#rental-search");
const rentalRows = document.querySelector("#rental-rows");
const visibleCount = document.querySelector("#visible-count");
const emptyState = document.querySelector("#empty-state");
const activeRentalTotal = document.querySelector("#active-rental-total");
const inventoryWork = document.querySelector("#inventory-work");
const materialSearch = document.querySelector("#material-search");
const materialsRows = document.querySelector("#materials-rows");
const materialsEmpty = document.querySelector("#materials-empty");
const worksGrid = document.querySelector("#works-grid");
const rentalPageWork = document.querySelector("#rental-page-work");
const rentalStatusFilter = document.querySelector("#rental-status-filter");
const rentalPageSearch = document.querySelector("#rental-page-search");
const rentalPageRows = document.querySelector("#rental-page-rows");
const rentalPageEmpty = document.querySelector("#rental-page-empty");
const rentalPageCount = document.querySelector("#rental-page-count");
const toolLocationFilter = document.querySelector("#tool-location-filter");
const toolSearch = document.querySelector("#tool-search");
const toolsRows = document.querySelector("#tools-rows");
const toolsEmpty = document.querySelector("#tools-empty");
const toolsCount = document.querySelector("#tools-count");
const movementCategory = document.querySelector("#movement-category");
const movementLocation = document.querySelector("#movement-location");
const movementSearch = document.querySelector("#movement-search");
const movementRows = document.querySelector("#movement-rows");
const movementEmpty = document.querySelector("#movement-empty");
const movementCount = document.querySelector("#movement-count");
const toast = document.querySelector("#toast");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return replacements[character];
  });
}

function formatQuantity(value) {
  return new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 }).format(value);
}

function getBalance(material, workId) {
  return material.stockByWork[workId] ?? 0;
}

function getLowStockPositions() {
  return state.materials.flatMap((material) =>
    material.workIds
      .filter((workId) => getBalance(material, workId) < material.minimum)
      .map((workId) => ({ material, workId })),
  );
}

function saveState(nextState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  state = nextState;
  render();
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function showFormError(element, message) {
  element.textContent = message;
  element.hidden = false;
}

function populateWorkSelect(select, includeAll = false, selectedId = "") {
  const previousValue = selectedId || select.value;
  const options = includeAll ? [new Option("Todas as obras", "todas")] : [];

  for (const work of state.works) {
    options.push(new Option(work.name, work.id));
  }
  select.replaceChildren(...options);

  if (options.some((option) => option.value === previousValue)) {
    select.value = previousValue;
  } else if (includeAll) {
    select.value = "todas";
  } else if (options.length > 0) {
    select.value = options[0].value;
  }
}

function getLocationLabel(locationId) {
  if (locationId === "depot") return "Depósito central";
  return state.works.find((work) => work.id === locationId)?.name ?? "Local não encontrado";
}

function getConditionLabel(condition) {
  const labels = {
    boa: "Em boas condições",
    reparo: "Precisa de reparo",
    manutencao: "Em manutenção",
  };
  return labels[condition] ?? "Condição não informada";
}

function getToolStatus(tool) {
  if (tool.condition === "manutencao") {
    return { className: "status-late", label: "Em manutenção" };
  }
  if (tool.condition === "reparo") {
    return { className: "status-soon", label: "Precisa de reparo" };
  }
  if (tool.locationId === "depot") {
    return { className: "status-active", label: "No depósito" };
  }
  return {
    className: "status-active",
    label: tool.responsible ? "Em uso" : "Na obra",
  };
}

function generateToolCode() {
  return `FERR-${String(state.tools.length + 1).padStart(3, "0")}`;
}

function populateLocationSelect(select, includeAll = false, selectedLocationId = "") {
  const previousValue = selectedLocationId || select.value;
  const options = includeAll ? [new Option("Todos os locais", "todas")] : [];
  options.push(new Option("Depósito central", "depot"));
  for (const work of state.works) {
    options.push(new Option(work.name, work.id));
  }
  select.replaceChildren(...options);

  if (options.some((option) => option.value === previousValue)) {
    select.value = previousValue;
  } else if (includeAll) {
    select.value = "todas";
  } else if (options.length > 0) {
    select.value = options[0].value;
  }
}

function renderDashboard() {
  const lowStock = getLowStockPositions();
  const lowStockWorks = new Set(lowStock.map((position) => position.workId));
  const activeRentals = state.rentals.filter((rental) => !rental.returnedAt);
  const rentalsNeedingAttention = activeRentals.filter((rental) => daysUntil(rental.dueDate) <= 7);
  const rentalAlertWorks = new Set(rentalsNeedingAttention.map((rental) => rental.workId));
  const toolsNeedingAttention = state.tools.filter((tool) => tool.condition !== "boa");
  document.querySelector("#works-count").textContent = String(state.works.length);
  document.querySelector("#owned-tool-count").textContent = String(state.tools.length);
  document.querySelector("#low-stock-count").textContent = String(lowStock.length);
  document.querySelector("#low-stock-message").textContent =
    `${lowStock.length} ${lowStock.length === 1 ? "saldo está" : "saldos estão"} abaixo do mínimo`;
  document.querySelector("#low-stock-works").textContent =
    `${lowStockWorks.size} ${lowStockWorks.size === 1 ? "obra" : "obras"}`;
  document.querySelector("#active-rental-count").textContent = String(activeRentals.length);
  document.querySelector("#active-rental-total").textContent = String(activeRentals.length);
  document.querySelector("#rental-due-note").textContent = rentalsNeedingAttention.length === 0
    ? "Nenhuma precisa de devolução agora"
    : `${rentalsNeedingAttention.length} perto do prazo ou atrasadas`;
  document.querySelector("#rental-alert-title").textContent = rentalsNeedingAttention.length > 0
    ? "Locações perto do vencimento ou atrasadas"
    : "Locações em dia";
  document.querySelector("#rental-alert-message").textContent =
    `${rentalsNeedingAttention.length} ${rentalsNeedingAttention.length === 1 ? "equipamento precisa" : "equipamentos precisam"} de atenção`;
  document.querySelector("#rental-alert-works").textContent =
    `${rentalAlertWorks.size} ${rentalAlertWorks.size === 1 ? "obra" : "obras"}`;
  document.querySelector("#tool-issue-message").textContent =
    `${toolsNeedingAttention.length} ${toolsNeedingAttention.length === 1 ? "ferramenta precisa" : "ferramentas precisam"} de reparo ou manutenção`;
  document.querySelector("#tool-issue-count").textContent =
    `${toolsNeedingAttention.length} ${toolsNeedingAttention.length === 1 ? "unidade" : "unidades"}`;
}

function renderMaterials() {
  const workId = inventoryWork.value || selectedWorkId;
  const searchTerm = materialSearch.value.trim().toLocaleLowerCase("pt-BR");
  const workMaterials = state.materials.filter((material) => {
    const belongsToWork = material.workIds.includes(workId);
    const matchesSearch = material.name.toLocaleLowerCase("pt-BR").includes(searchTerm);
    return belongsToWork && matchesSearch;
  });

  materialsRows.innerHTML = workMaterials.map((material) => {
    const balance = getBalance(material, workId);
    const isLow = balance < material.minimum;
    return `
      <tr>
        <td><span class="equipment-name">${escapeHtml(material.name)}</span></td>
        <td>${escapeHtml(material.unit)}</td>
        <td><strong class="stock-quantity">${formatQuantity(balance)}</strong></td>
        <td>${formatQuantity(material.minimum)} ${escapeHtml(material.unit)}</td>
        <td><span class="status-pill ${isLow ? "status-soon" : "status-active"}"><span></span>${isLow ? "Repor" : "Em estoque"}</span></td>
        <td><button class="table-action" type="button" data-movement-id="${escapeHtml(material.id)}">Movimentar</button></td>
      </tr>
    `;
  }).join("");

  materialsEmpty.hidden = workMaterials.length !== 0;
}

function renderWorks() {
  worksGrid.innerHTML = state.works.map((work) => {
    const materialsInWork = state.materials.filter((material) => material.workIds.includes(work.id));
    const lowStockCount = materialsInWork.filter((material) => getBalance(material, work.id) < material.minimum).length;
    const activeRentals = state.rentals
      .filter((rental) => rental.workId === work.id && !rental.returnedAt)
      .sort((first, second) => first.dueDate.localeCompare(second.dueDate));
    const rentedQuantity = activeRentals.reduce((total, rental) => total + Number(rental.quantity), 0);
    const rentalList = activeRentals.length
      ? `<ul class="work-rentals-list">${activeRentals.map((rental) => {
        const status = getRentalStatus(rental);
        return `
          <li class="work-rental-item">
            <div class="work-rental-info">
              <strong>${escapeHtml(rental.equipment)}</strong>
              <span>Qtd. ${formatQuantity(rental.quantity)} · ${escapeHtml(rental.supplier)}</span>
            </div>
            <span class="status-pill ${status.className}"><span></span>${escapeHtml(status.label)}</span>
          </li>
        `;
      }).join("")}</ul>`
      : '<p class="work-rentals-empty">Nenhuma locação ativa nesta obra.</p>';

    return `
      <article class="work-card">
        <div class="work-card-top"><span class="work-card-icon" aria-hidden="true">O</span><span class="work-status"><span></span>Em andamento</span></div>
        <h2>${escapeHtml(work.name)}</h2>
        <p class="work-location">${escapeHtml(work.location)}</p>
        <div class="work-card-stats"><span>${materialsInWork.length} materiais</span><span>${lowStockCount} saldos baixos</span></div>
        <section class="work-rentals" aria-label="Ferramentas alugadas">
          <div class="work-rentals-heading">
            <h3>Ferramentas alugadas</h3>
            <span>${formatQuantity(rentedQuantity)} ${rentedQuantity === 1 ? "unidade" : "unidades"}</span>
          </div>
          ${rentalList}
        </section>
        <button class="text-button work-stock-button" type="button" data-open-stock="${escapeHtml(work.id)}">Ver estoque <span aria-hidden="true">→</span></button>
      </article>
    `;
  }).join("");
}

function renderTools() {
  const selectedLocationId = toolLocationFilter.value;
  const searchTerm = toolSearch.value.trim().toLocaleLowerCase("pt-BR");
  const filteredTools = state.tools.filter((tool) => {
    const matchesLocation = selectedLocationId === "todas" || tool.locationId === selectedLocationId;
    const locationName = getLocationLabel(tool.locationId);
    const searchableText = `${tool.name} ${tool.code} ${tool.serial} ${tool.responsible} ${locationName}`.toLocaleLowerCase("pt-BR");
    return matchesLocation && searchableText.includes(searchTerm);
  });

  toolsRows.innerHTML = filteredTools.map((tool) => {
    const status = getToolStatus(tool);
    const conditionClass = tool.condition === "manutencao" ? "status-late" : tool.condition === "reparo" ? "status-soon" : "status-active";
    const identity = tool.serial ? `${tool.code} · Série ${tool.serial}` : tool.code;
    const responsible = tool.responsible || (tool.locationId === "depot" ? "Sem responsável definido" : getLocationLabel(tool.locationId));
    return `
      <tr>
        <td><span class="equipment-name">${escapeHtml(tool.name)}</span><span class="equipment-meta">${escapeHtml(identity)}</span></td>
        <td>${escapeHtml(getLocationLabel(tool.locationId))}</td>
        <td>${escapeHtml(responsible)}</td>
        <td><span class="status-pill ${conditionClass}"><span></span>${escapeHtml(getConditionLabel(tool.condition))}</span></td>
        <td><span class="status-pill ${status.className}"><span></span>${escapeHtml(status.label)}</span></td>
        <td><button class="table-action" type="button" data-update-tool="${escapeHtml(tool.id)}">Atualizar</button></td>
      </tr>
    `;
  }).join("");

  toolsCount.textContent = String(filteredTools.length);
  toolsEmpty.hidden = filteredTools.length !== 0;
}

function getMovementEntityType(movement) {
  return movement.entityType ?? (movement.materialId ? "material" : "other");
}

function getMovementItem(movement) {
  const entityType = getMovementEntityType(movement);
  if (entityType === "material") {
    const material = state.materials.find((item) => item.id === (movement.materialId ?? movement.entityId));
    return {
      name: movement.itemName ?? material?.name ?? "Material removido",
      code: material?.unit ?? movement.unit ?? "",
    };
  }
  if (entityType === "tool") {
    const tool = state.tools.find((item) => item.id === (movement.toolId ?? movement.entityId));
    return {
      name: movement.itemName ?? tool?.name ?? "Ferramenta removida",
      code: movement.itemCode ?? tool?.code ?? "",
    };
  }
  if (entityType === "rental") {
    const rental = state.rentals.find((item) => item.id === (movement.rentalId ?? movement.entityId));
    return {
      name: movement.itemName ?? rental?.equipment ?? "Equipamento alugado",
      code: movement.supplier ?? rental?.supplier ?? "",
    };
  }
  return { name: movement.itemName ?? "Registro", code: "" };
}

function movementLocationIds(movement) {
  return [movement.workId, movement.fromLocationId, movement.toLocationId].filter(Boolean);
}

function movementRowMarkup(movement) {
  const item = getMovementItem(movement);
  const entityType = getMovementEntityType(movement);
  const locationIds = movementLocationIds(movement);
  const locationText = movement.fromLocationId && movement.toLocationId && movement.fromLocationId !== movement.toLocationId
    ? `${getLocationLabel(movement.fromLocationId)} → ${getLocationLabel(movement.toLocationId)}`
    : getLocationLabel(movement.toLocationId ?? movement.workId ?? movement.fromLocationId);
  const quantity = entityType === "tool"
    ? "1 unidade"
    : movement.quantity === undefined
      ? "—"
      : `${formatQuantity(movement.quantity)} ${entityType === "rental" ? "un." : item.code}`;
  const details = [movement.responsible, movement.note].filter(Boolean).join(" · ") || "—";
  const createdAt = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(movement.createdAt));

  return `
    <tr data-location-ids="${escapeHtml(locationIds.join(","))}">
      <td>${createdAt}</td>
      <td><span class="movement-type movement-${escapeHtml(entityType)}">${escapeHtml(movement.kind)}</span></td>
      <td><span class="equipment-name">${escapeHtml(item.name)}</span>${item.code ? `<span class="equipment-meta">${escapeHtml(item.code)}</span>` : ""}</td>
      <td>${escapeHtml(locationText)}</td>
      <td>${escapeHtml(quantity)}</td>
      <td>${escapeHtml(details)}</td>
    </tr>
  `;
}

function renderMovements() {
  const category = movementCategory.value;
  const selectedLocationId = movementLocation.value;
  const searchTerm = movementSearch.value.trim().toLocaleLowerCase("pt-BR");
  const filteredMovements = [...state.movements]
    .sort((first, second) => second.createdAt.localeCompare(first.createdAt))
    .filter((movement) => {
      const typeMatches = category === "todas" || getMovementEntityType(movement) === category;
      const locationMatches = selectedLocationId === "todas" || movementLocationIds(movement).includes(selectedLocationId);
      const item = getMovementItem(movement);
      const searchableText = `${movement.kind} ${item.name} ${item.code} ${movement.note ?? ""} ${movement.responsible ?? ""}`.toLocaleLowerCase("pt-BR");
      return typeMatches && locationMatches && searchableText.includes(searchTerm);
    });

  movementRows.innerHTML = filteredMovements.map(movementRowMarkup).join("");
  movementCount.textContent = String(filteredMovements.length);
  movementEmpty.hidden = filteredMovements.length !== 0;
}

function getRentalStatus(rental) {
  if (rental.returnedAt) {
    return { className: "status-returned", label: `Devolvida em ${formatDate(rental.returnedAt)}` };
  }

  const daysRemaining = daysUntil(rental.dueDate);
  if (daysRemaining < 0) {
    const daysLate = Math.abs(daysRemaining);
    return { className: "status-late", label: `Atrasada há ${daysLate} ${daysLate === 1 ? "dia" : "dias"}` };
  }
  if (daysRemaining === 0) {
    return { className: "status-soon", label: "Vence hoje" };
  }
  if (daysRemaining <= 7) {
    return { className: "status-soon", label: `Vence em ${daysRemaining} dias` };
  }
  return { className: "status-active", label: "Em dia" };
}

function rentalRowMarkup(rental, includeAction) {
  const work = state.works.find((item) => item.id === rental.workId);
  const status = getRentalStatus(rental);
  const returnConditions = {
    bom: "Boas condições",
    reparo: "Precisa de reparo",
    incompleto: "Devolvido incompleto",
  };
  const details = rental.returnedAt && rental.returnCondition
    ? `${returnConditions[rental.returnCondition] ?? "Condição não informada"} · Devolvida em ${formatDate(rental.returnedAt)}`
    : `Qtd. ${formatQuantity(rental.quantity)}`;
  const action = includeAction
    ? rental.returnedAt
      ? "<span class=\"history-label\">Encerrada</span>"
      : `<button class="table-action" type="button" data-return-rental="${escapeHtml(rental.id)}">Registrar devolução</button>`
    : "";

  return `
    <tr>
      <td><span class="equipment-name">${escapeHtml(rental.equipment)}</span><span class="equipment-meta">${escapeHtml(details)}</span></td>
      <td>${escapeHtml(work?.name ?? "Obra não encontrada")}</td>
      <td>${escapeHtml(rental.supplier)}</td>
      <td>${formatDate(rental.dueDate)}</td>
      <td><span class="status-pill ${status.className}"><span></span>${status.label}</span></td>
      ${includeAction ? `<td>${action}</td>` : ""}
    </tr>
  `;
}

function matchesRental(rental, selectedWorkId, searchTerm) {
  const work = state.works.find((item) => item.id === rental.workId);
  const matchesWork = selectedWorkId === "todas" || rental.workId === selectedWorkId;
  const searchableText = `${rental.equipment} ${rental.supplier} ${work?.name ?? ""}`.toLocaleLowerCase("pt-BR");
  return matchesWork && searchableText.includes(searchTerm);
}

function renderRentalTables() {
  const activeRentals = state.rentals.filter((rental) => !rental.returnedAt);
  const dashboardSearchTerm = rentalSearch.value.trim().toLocaleLowerCase("pt-BR");
  const dashboardRentals = [...activeRentals]
    .filter((rental) => matchesRental(rental, workFilter.value, dashboardSearchTerm))
    .sort((first, second) => first.dueDate.localeCompare(second.dueDate))
    .slice(0, 4);

  rentalRows.innerHTML = dashboardRentals.map((rental) => rentalRowMarkup(rental, false)).join("");
  visibleCount.textContent = String(dashboardRentals.length);
  activeRentalTotal.textContent = String(activeRentals.length);
  emptyState.hidden = dashboardRentals.length !== 0;

  const pageSearchTerm = rentalPageSearch.value.trim().toLocaleLowerCase("pt-BR");
  const includeReturned = rentalStatusFilter.value === "todas";
  const pageRentals = [...state.rentals]
    .filter((rental) => (includeReturned || !rental.returnedAt) && matchesRental(rental, rentalPageWork.value, pageSearchTerm))
    .sort((first, second) => {
      if (first.returnedAt && second.returnedAt) return second.returnedAt.localeCompare(first.returnedAt);
      if (first.returnedAt) return 1;
      if (second.returnedAt) return -1;
      return first.dueDate.localeCompare(second.dueDate);
    });

  rentalPageRows.innerHTML = pageRentals.map((rental) => rentalRowMarkup(rental, true)).join("");
  rentalPageCount.textContent = String(pageRentals.length);
  rentalPageEmpty.hidden = pageRentals.length !== 0;
}

function filterRentals() {
  renderRentalTables();
}

function render() {
  populateWorkSelect(workFilter, true);
  populateWorkSelect(rentalPageWork, true);
  populateWorkSelect(inventoryWork, false, selectedWorkId);
  selectedWorkId = inventoryWork.value;
  populateWorkSelect(document.querySelector("#material-work-choice"), false, selectedWorkId);
  populateWorkSelect(document.querySelector("#rental-work-choice"), false, selectedWorkId);
  populateLocationSelect(toolLocationFilter, true);
  populateLocationSelect(movementLocation, true);
  populateLocationSelect(document.querySelector("#tool-location-choice"), false, "depot");
  const selectedTool = state.tools.find((tool) => tool.id === selectedToolId);
  populateLocationSelect(document.querySelector("#tool-update-location"), false, selectedTool?.locationId);
  renderDashboard();
  renderMaterials();
  renderTools();
  renderWorks();
  renderRentalTables();
  renderMovements();
}

function showView(viewName) {
  const viewTitles = {
    overview: "Visão geral",
    materials: "Materiais",
    tools: "Ferramentas",
    works: "Obras",
    rentals: "Locações",
    movements: "Movimentações",
  };

  for (const panel of document.querySelectorAll("[data-view-panel]")) {
    panel.hidden = panel.dataset.viewPanel !== viewName;
  }

  for (const button of document.querySelectorAll("[data-view-button]")) {
    const isActive = button.dataset.viewButton === viewName;
    button.classList.toggle("is-active", isActive);
    if (isActive) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  }

  breadcrumbTitle.textContent = viewTitles[viewName];
}

function openMovementDialog(materialId) {
  const material = state.materials.find((item) => item.id === materialId);
  const work = state.works.find((item) => item.id === selectedWorkId);
  if (!material || !work) return;

  selectedMaterialId = materialId;
  document.querySelector("#movement-context").textContent =
    `${material.name} · ${work.name} · Saldo atual: ${formatQuantity(getBalance(material, work.id))} ${material.unit}`;
  document.querySelector("#movement-error").hidden = true;
  document.querySelector("#movement-form").reset();
  document.querySelector("#movement-dialog").showModal();
}

function openRentalReturnDialog(rentalId) {
  const rental = state.rentals.find((item) => item.id === rentalId);
  const work = rental && state.works.find((item) => item.id === rental.workId);
  if (!rental || !work || rental.returnedAt) return;

  selectedRentalId = rentalId;
  document.querySelector("#rental-return-context").textContent =
    `${rental.equipment} · ${work.name} · Prevista para ${formatDate(rental.dueDate)}`;
  document.querySelector("#rental-return-error").hidden = true;
  const form = document.querySelector("#rental-return-form");
  form.reset();
  form.elements.returnedAt.value = toDateInputValue(new Date());
  form.elements.returnedAt.min = rental.startDate;
  form.elements.returnedAt.max = toDateInputValue(new Date());
  document.querySelector("#rental-return-dialog").showModal();
}

function openDialog(dialogId, formId, errorId) {
  document.querySelector(`#${formId}`).reset();
  document.querySelector(`#${errorId}`).hidden = true;
  document.querySelector(`#${dialogId}`).showModal();
}

if (today) {
  today.textContent = new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());
}

for (const button of document.querySelectorAll("[data-view-button]")) {
  button.addEventListener("click", () => showView(button.dataset.viewButton));
}

workFilter.addEventListener("change", filterRentals);
rentalSearch.addEventListener("input", filterRentals);
rentalPageWork.addEventListener("change", filterRentals);
rentalStatusFilter.addEventListener("change", filterRentals);
rentalPageSearch.addEventListener("input", filterRentals);
inventoryWork.addEventListener("change", () => {
  selectedWorkId = inventoryWork.value;
  renderMaterials();
});
materialSearch.addEventListener("input", renderMaterials);
toolLocationFilter.addEventListener("change", renderTools);
toolSearch.addEventListener("input", renderTools);
movementCategory.addEventListener("change", renderMovements);
movementLocation.addEventListener("change", renderMovements);
movementSearch.addEventListener("input", renderMovements);

document.querySelector("#new-material").addEventListener("click", () => {
  openDialog("material-dialog", "material-form", "material-error");
  populateWorkSelect(document.querySelector("#material-work-choice"), false, selectedWorkId);
});

document.querySelector("#new-work").addEventListener("click", () => {
  openDialog("work-dialog", "work-form", "work-error");
});

document.querySelector("#new-tool").addEventListener("click", () => {
  openDialog("tool-dialog", "tool-form", "tool-error");
  populateLocationSelect(document.querySelector("#tool-location-choice"), false, "depot");
  document.querySelector("#tool-code-preview").value = generateToolCode();
});

document.querySelector("#new-rental").addEventListener("click", () => {
  openDialog("rental-dialog", "rental-form", "rental-error");
  populateWorkSelect(document.querySelector("#rental-work-choice"), false, selectedWorkId);
  const todayValue = toDateInputValue(new Date());
  const startDate = document.querySelector("#rental-start-date");
  const dueDate = document.querySelector("#rental-due-date");
  startDate.value = todayValue;
  dueDate.value = addDaysToDate(todayValue, 7);
  dueDate.min = startDate.value;
});

document.querySelector("#rental-start-date").addEventListener("change", (event) => {
  const dueDate = document.querySelector("#rental-due-date");
  dueDate.min = event.currentTarget.value;
  if (dueDate.value < event.currentTarget.value) {
    dueDate.value = event.currentTarget.value;
  }
});

document.querySelectorAll("[data-open-view]").forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.openView));
});

materialsRows.addEventListener("click", (event) => {
  const button = event.target.closest("[data-movement-id]");
  if (button) openMovementDialog(button.dataset.movementId);
});

toolsRows.addEventListener("click", (event) => {
  const button = event.target.closest("[data-update-tool]");
  if (!button) return;

  const tool = state.tools.find((item) => item.id === button.dataset.updateTool);
  if (!tool) return;
  selectedToolId = tool.id;
  const form = document.querySelector("#tool-update-form");
  form.reset();
  populateLocationSelect(document.querySelector("#tool-update-location"), false, tool.locationId);
  form.elements.responsible.value = tool.responsible;
  form.elements.condition.value = tool.condition;
  document.querySelector("#tool-update-context").textContent =
    `${tool.code} · ${tool.name} · ${getLocationLabel(tool.locationId)}`;
  document.querySelector("#tool-update-error").hidden = true;
  document.querySelector("#tool-update-dialog").showModal();
});

rentalPageRows.addEventListener("click", (event) => {
  const button = event.target.closest("[data-return-rental]");
  if (button) openRentalReturnDialog(button.dataset.returnRental);
});

worksGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-stock]");
  if (!button) return;

  selectedWorkId = button.dataset.openStock;
  inventoryWork.value = selectedWorkId;
  renderMaterials();
  showView("materials");
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

document.querySelector("#material-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get("name")).trim();
  const workId = String(formData.get("workId"));
  const minimum = Number(formData.get("minimum"));
  const quantity = Number(formData.get("quantity"));
  const duplicate = state.materials.some((material) =>
    material.workIds.includes(workId) && material.name.toLocaleLowerCase("pt-BR") === name.toLocaleLowerCase("pt-BR"),
  );

  if (duplicate) {
    showFormError(document.querySelector("#material-error"), "Já existe um material com esse nome nesta obra.");
    return;
  }

  const material = {
    id: crypto.randomUUID(),
    name,
    unit: String(formData.get("unit")),
    minimum,
    workIds: [workId],
    stockByWork: { [workId]: quantity },
  };
  const movements = quantity > 0
    ? [...state.movements, {
      id: crypto.randomUUID(),
      entityType: "material",
      materialId: material.id,
      itemName: material.name,
      unit: material.unit,
      workId,
      kind: "entrada",
      quantity,
      note: "Saldo inicial",
      createdAt: new Date().toISOString(),
    }]
    : state.movements;

  selectedWorkId = workId;
  saveState({ ...state, materials: [...state.materials, material], movements });
  document.querySelector("#material-dialog").close();
  showToast("Material cadastrado.");
});

document.querySelector("#movement-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const kind = String(formData.get("kind"));
  const quantity = Number(formData.get("quantity"));
  const material = state.materials.find((item) => item.id === selectedMaterialId);
  const currentBalance = material ? getBalance(material, selectedWorkId) : 0;
  const error = document.querySelector("#movement-error");

  if (!material) {
    showFormError(error, "Não foi possível localizar o material. Feche e tente novamente.");
    return;
  }
  if (kind === "consumo" && quantity > currentBalance) {
    showFormError(error, `O consumo não pode ser maior que o saldo disponível (${formatQuantity(currentBalance)} ${material.unit}).`);
    return;
  }

  const nextBalance = kind === "entrada" ? currentBalance + quantity : currentBalance - quantity;
  const updatedMaterial = {
    ...material,
    stockByWork: { ...material.stockByWork, [selectedWorkId]: nextBalance },
  };
  const movement = {
    id: crypto.randomUUID(),
    entityType: "material",
    materialId: material.id,
    itemName: material.name,
    unit: material.unit,
    workId: selectedWorkId,
    kind,
    quantity,
    note: String(formData.get("note")).trim(),
    createdAt: new Date().toISOString(),
  };
  const materials = state.materials.map((item) => item.id === material.id ? updatedMaterial : item);

  saveState({ ...state, materials, movements: [...state.movements, movement] });
  document.querySelector("#movement-dialog").close();
  showToast(kind === "entrada" ? "Entrada registrada." : "Consumo registrado.");
});

document.querySelector("#tool-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name")).trim();
  const serial = String(formData.get("serial")).trim();
  const normalizedSerial = serial.toLocaleLowerCase("pt-BR");
  const duplicateSerial = normalizedSerial && state.tools.some((tool) => String(tool.serial ?? "").toLocaleLowerCase("pt-BR") === normalizedSerial);

  if (duplicateSerial) {
    showFormError(document.querySelector("#tool-error"), "Já existe uma ferramenta com esse número de série ou patrimônio.");
    return;
  }

  const tool = {
    id: crypto.randomUUID(),
    code: generateToolCode(),
    name,
    serial,
    locationId: String(formData.get("locationId")),
    responsible: String(formData.get("responsible")).trim(),
    condition: String(formData.get("condition")),
  };
  const movement = {
    id: crypto.randomUUID(),
    entityType: "tool",
    toolId: tool.id,
    itemName: tool.name,
    itemCode: tool.code,
    kind: "Cadastro de ferramenta",
    toLocationId: tool.locationId,
    quantity: 1,
    responsible: tool.responsible,
    note: "Ferramenta cadastrada individualmente",
    createdAt: new Date().toISOString(),
  };

  saveState({ ...state, tools: [...state.tools, tool], movements: [...state.movements, movement] });
  document.querySelector("#tool-dialog").close();
  showToast("Ferramenta cadastrada.");
});

document.querySelector("#tool-update-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const tool = state.tools.find((item) => item.id === selectedToolId);
  const error = document.querySelector("#tool-update-error");
  if (!tool) {
    showFormError(error, "Não foi possível localizar a ferramenta. Feche e tente novamente.");
    return;
  }

  const formData = new FormData(event.currentTarget);
  const locationId = String(formData.get("locationId"));
  const responsible = String(formData.get("responsible")).trim();
  const condition = String(formData.get("condition"));
  const note = String(formData.get("note")).trim();
  const locationChanged = locationId !== tool.locationId;
  const responsibleChanged = responsible !== tool.responsible;
  const conditionChanged = condition !== tool.condition;

  if (!locationChanged && !responsibleChanged && !conditionChanged && !note) {
    showToast("Nenhuma alteração para salvar.");
    return;
  }

  const updatedTool = { ...tool, locationId, responsible, condition };
  const createdAt = new Date().toISOString();
  const movements = [];

  if (locationChanged) {
    movements.push({
      id: crypto.randomUUID(),
      entityType: "tool",
      toolId: tool.id,
      itemName: tool.name,
      itemCode: tool.code,
      kind: "Transferência de ferramenta",
      fromLocationId: tool.locationId,
      toLocationId: locationId,
      workId: locationId === "depot" ? tool.locationId : locationId,
      quantity: 1,
      responsible,
      note,
      createdAt,
    });
  } else if (responsibleChanged) {
    movements.push({
      id: crypto.randomUUID(),
      entityType: "tool",
      toolId: tool.id,
      itemName: tool.name,
      itemCode: tool.code,
      kind: "Responsável atualizado",
      fromLocationId: locationId,
      toLocationId: locationId,
      workId: locationId === "depot" ? undefined : locationId,
      quantity: 1,
      responsible,
      note,
      createdAt,
    });
  }

  if (conditionChanged) {
    movements.push({
      id: crypto.randomUUID(),
      entityType: "tool",
      toolId: tool.id,
      itemName: tool.name,
      itemCode: tool.code,
      kind: "Condição atualizada",
      fromLocationId: locationId,
      toLocationId: locationId,
      workId: locationId === "depot" ? undefined : locationId,
      quantity: 1,
      responsible,
      note: `Condição alterada de ${getConditionLabel(tool.condition)} para ${getConditionLabel(condition)}${note ? `. ${note}` : ""}`,
      createdAt,
    });
  }

  if (movements.length === 0 && note) {
    movements.push({
      id: crypto.randomUUID(),
      entityType: "tool",
      toolId: tool.id,
      itemName: tool.name,
      itemCode: tool.code,
      kind: "Observação registrada",
      fromLocationId: locationId,
      toLocationId: locationId,
      workId: locationId === "depot" ? undefined : locationId,
      quantity: 1,
      responsible,
      note,
      createdAt,
    });
  }

  const tools = state.tools.map((item) => item.id === tool.id ? updatedTool : item);
  saveState({ ...state, tools, movements: [...state.movements, ...movements] });
  document.querySelector("#tool-update-dialog").close();
  showToast("Ferramenta atualizada.");
});

document.querySelector("#work-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name")).trim();
  const location = String(formData.get("location")).trim();
  const duplicate = state.works.some((work) => work.name.toLocaleLowerCase("pt-BR") === name.toLocaleLowerCase("pt-BR"));

  if (duplicate) {
    showFormError(document.querySelector("#work-error"), "Já existe uma obra com esse nome.");
    return;
  }

  const work = { id: crypto.randomUUID(), name, location };
  selectedWorkId = work.id;
  saveState({ ...state, works: [...state.works, work] });
  document.querySelector("#work-dialog").close();
  showToast("Obra cadastrada.");
});

document.querySelector("#rental-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const startDate = String(formData.get("startDate"));
  const dueDate = String(formData.get("dueDate"));
  const error = document.querySelector("#rental-error");

  if (dueDate < startDate) {
    showFormError(error, "A devolução prevista não pode ser anterior à data de início.");
    return;
  }

  const rental = {
    id: crypto.randomUUID(),
    equipment: String(formData.get("equipment")).trim(),
    quantity: Number(formData.get("quantity")),
    supplier: String(formData.get("supplier")).trim(),
    workId: String(formData.get("workId")),
    startDate,
    dueDate,
    returnedAt: null,
    returnCondition: null,
  };
  const movement = {
    id: crypto.randomUUID(),
    entityType: "rental",
    rentalId: rental.id,
    itemName: rental.equipment,
    supplier: rental.supplier,
    kind: "Locação iniciada",
    workId: rental.workId,
    quantity: rental.quantity,
    note: "",
    createdAt: new Date().toISOString(),
  };
  saveState({ ...state, rentals: [...state.rentals, rental], movements: [...state.movements, movement] });
  document.querySelector("#rental-dialog").close();
  showToast("Locação cadastrada.");
});

document.querySelector("#rental-return-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const returnedAt = String(formData.get("returnedAt"));
  const rental = state.rentals.find((item) => item.id === selectedRentalId);
  const error = document.querySelector("#rental-return-error");

  if (!rental || rental.returnedAt) {
    showFormError(error, "Esta locação não está mais ativa. Atualize a tela e tente novamente.");
    return;
  }
  if (returnedAt < rental.startDate || returnedAt > toDateInputValue(new Date())) {
    showFormError(error, "Informe uma data de devolução entre o início da locação e hoje.");
    return;
  }

  const updatedRentals = state.rentals.map((item) => item.id === rental.id
    ? { ...item, returnedAt, returnCondition: String(formData.get("condition")) }
    : item,
  );
  const returnConditions = {
    bom: "Devolvido em boas condições",
    reparo: "Precisa de reparo",
    incompleto: "Devolvido incompleto",
  };
  const movement = {
    id: crypto.randomUUID(),
    entityType: "rental",
    rentalId: rental.id,
    itemName: rental.equipment,
    supplier: rental.supplier,
    kind: "Devolução de locação",
    workId: rental.workId,
    quantity: rental.quantity,
    note: returnConditions[String(formData.get("condition"))],
    createdAt: new Date().toISOString(),
  };
  saveState({ ...state, rentals: updatedRentals, movements: [...state.movements, movement] });
  document.querySelector("#rental-return-dialog").close();
  showToast("Devolução registrada.");
});

document.querySelector("#reset-demo").addEventListener("click", () => {
  const confirmed = window.confirm("Restaurar os dados originais da demonstração? As alterações deste navegador serão apagadas.");
  if (!confirmed) return;

  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
});

render();
