const spaces = Array.of(
  { name: "GO", sub: "COLLECT $200", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0, corner: true },
  { name: "Mediterranean", group: "brown", color: "#8B4513", price: 60, rents: Array.of(2, 10, 30, 90, 160, 250), houseCost: 50 },
  { name: "Community Chest", sub: "DRAW", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0 },
  { name: "Baltic Ave", group: "brown", color: "#8B4513", price: 60, rents: Array.of(4, 20, 60, 180, 320, 450), houseCost: 50 },
  { name: "Income Tax", sub: "PAY $200", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0 },
  { name: "Reading RR", sub: "RAILROAD", group: "railroad", color: "#333", price: 200, rents: Array.of(25, 50, 100, 200), houseCost: 0 },
  { name: "Oriental Ave", group: "lightblue", color: "#87CEEB", price: 100, rents: Array.of(6, 30, 90, 270, 400, 550), houseCost: 50 },
  { name: "Chance", sub: "DRAW", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0 },
  { name: "Vermont Ave", group: "lightblue", color: "#87CEEB", price: 100, rents: Array.of(6, 30, 90, 270, 400, 550), houseCost: 50 },
  { name: "Connecticut", group: "lightblue", color: "#87CEEB", price: 120, rents: Array.of(8, 40, 100, 300, 450, 600), houseCost: 50 },
  { name: "IN JAIL", sub: "JUST VISITING", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0, corner: true },
  { name: "St. Charles", group: "pink", color: "#FF69B4", price: 140, rents: Array.of(10, 50, 150, 450, 625, 750), houseCost: 100 },
  { name: "Electric Co", sub: "UTILITY", group: "utility", color: "#999", price: 150, rents: Array.of(20, 50), houseCost: 0 },
  { name: "States Ave", group: "pink", color: "#FF69B4", price: 140, rents: Array.of(10, 50, 150, 450, 625, 750), houseCost: 100 },
  { name: "Virginia Ave", group: "pink", color: "#FF69B4", price: 160, rents: Array.of(12, 60, 180, 500, 700, 900), houseCost: 100 },
  { name: "Penn RR", sub: "RAILROAD", group: "railroad", color: "#333", price: 200, rents: Array.of(25, 50, 100, 200), houseCost: 0 },
  { name: "St. James", group: "orange", color: "#FFA500", price: 180, rents: Array.of(14, 70, 200, 550, 750, 950), houseCost: 100 },
  { name: "Community Chest", sub: "DRAW", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0 },
  { name: "Tennessee", group: "orange", color: "#FFA500", price: 180, rents: Array.of(14, 70, 200, 550, 750, 950), houseCost: 100 },
  { name: "New York", group: "orange", color: "#FFA500", price: 200, rents: Array.of(16, 80, 220, 600, 800, 1000), houseCost: 100 },
  { name: "FREE PARKING", sub: "REST", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0, corner: true },
  { name: "Kentucky Ave", group: "red", color: "#FF0000", price: 220, rents: Array.of(18, 90, 250, 700, 875, 1050), houseCost: 150 },
  { name: "Chance", sub: "DRAW", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0 },
  { name: "Indiana Ave", group: "red", color: "#FF0000", price: 220, rents: Array.of(18, 90, 250, 700, 875, 1050), houseCost: 150 },
  { name: "Illinois Ave", group: "red", color: "#FF0000", price: 240, rents: Array.of(20, 100, 300, 750, 925, 1100), houseCost: 150 },
  { name: "B&O RR", sub: "RAILROAD", group: "railroad", color: "#333", price: 200, rents: Array.of(25, 50, 100, 200), houseCost: 0 },
  { name: "Atlantic Ave", group: "yellow", color: "#FFD700", price: 260, rents: Array.of(22, 110, 330, 800, 975, 1150), houseCost: 150 },
  { name: "Ventnor Ave", group: "yellow", color: "#FFD700", price: 260, rents: Array.of(22, 110, 330, 800, 975, 1150), houseCost: 150 },
  { name: "Water Works", sub: "UTILITY", group: "utility", color: "#999", price: 150, rents: Array.of(20, 50), houseCost: 0 },
  { name: "Marvin Gardens", group: "yellow", color: "#FFD700", price: 280, rents: Array.of(24, 120, 360, 850, 1025, 1200), houseCost: 150 },
  { name: "GO TO JAIL", sub: "LOCKUP", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0, corner: true },
  { name: "Pacific Ave", group: "green", color: "#008000", price: 300, rents: Array.of(26, 130, 390, 900, 1100, 1275), houseCost: 200 },
  { name: "North Carolina", group: "green", color: "#008000", price: 300, rents: Array.of(26, 130, 390, 900, 1100, 1275), houseCost: 200 },
  { name: "Community Chest", sub: "DRAW", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0 },
  { name: "Pennsylvania", group: "green", color: "#008000", price: 320, rents: Array.of(28, 150, 450, 1000, 1200, 1400), houseCost: 200 },
  { name: "Short Line", sub: "RAILROAD", group: "railroad", color: "#333", price: 200, rents: Array.of(25, 50, 100, 200), houseCost: 0 },
  { name: "Chance", sub: "DRAW", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0 },
  { name: "Park Place", group: "darkblue", color: "#00008B", price: 350, rents: Array.of(35, 175, 500, 1100, 1300, 1500), houseCost: 200 },
  { name: "Luxury Tax", sub: "PAY $100", group: "", color: "", price: 0, rents: Array.of(), houseCost: 0 },
  { name: "Boardwalk", group: "darkblue", color: "#00008B", price: 400, rents: Array.of(50, 200, 600, 1400, 1700, 2000), houseCost: 200 }
);

const chanceCards = Array.of(
  { text: "Advance to GO! Collect $200.", action: "move", target: 0, collectGo: true },
  { text: "Bank pays you dividend of $50.", action: "cash", amount: 50 },
  { text: "Speeding fine! Pay $15.", action: "cash", amount: -15 },
  { text: "Take a walk on the Boardwalk! Advance to Boardwalk.", action: "move", target: 39, collectGo: false },
  { text: "Your building loan matures. Collect $150.", action: "cash", amount: 150 },
  { text: "Go directly to Jail! Do not pass GO.", action: "move", target: 10, collectGo: false }
);

const chestCards = Array.of(
  { text: "Bank error in your favor! Collect $200.", action: "cash", amount: 200 },
  { text: "Doctor's fees. Pay $50.", action: "cash", amount: -50 },
  { text: "From sale of stock you get $50.", action: "cash", amount: 50 },
  { text: "Holiday fund matures. Receive $100.", action: "cash", amount: 100 },
  { text: "Income tax refund. Collect $20.", action: "cash", amount: 20 },
  { text: "Pay hospital fees of $100.", action: "cash", amount: -100 }
);

const players = Array.of(
  { id: 0, name: "You", color: "#e63946", pos: 0, cash: 1500, isCPU: false },
  { id: 1, name: "CPU 1", color: "#3a86ff", pos: 0, cash: 1500, isCPU: true, style: "cautious", minReserve: 450, buyChance: 0.75 },
  { id: 2, name: "CPU 2", color: "#2a9d8f", pos: 0, cash: 1500, isCPU: true, style: "strategic", minReserve: 250, buyChance: 0.8 },
  { id: 3, name: "CPU 3", color: "#f4a261", pos: 0, cash: 1500, isCPU: true, style: "bold", minReserve: 120, buyChance: 0.9 }
);

let currentPlayerIndex = 0;
let isLoadingSave = false;

const board = document.getElementById("board");
const rollBtn = document.getElementById("roll-btn");
const buyBtn = document.getElementById("buy-btn");
const buildBtn = document.getElementById("build-btn");
const tradeBtn = document.getElementById("trade-btn");
const endTurnBtn = document.getElementById("end-turn-btn");
const saveBtn = document.getElementById("save-btn");
const resetBtn = document.getElementById("reset-btn");
const saveIndicator = document.getElementById("save-indicator");
const scoreboard = document.getElementById("scoreboard");
const ownedList = document.getElementById("owned-list");
const resultText = document.getElementById("dice-result");

const cardModal = document.getElementById("card-modal");
const cardHeader = document.getElementById("card-header");
const cardBody = document.getElementById("card-body");
const cardCloseBtn = document.getElementById("card-close-btn");

const tradeModal = document.getElementById("trade-modal");
const tradeCpuSelect = document.getElementById("trade-cpu-select");
const tradePropSelect = document.getElementById("trade-prop-select");
const tradeOfferInput = document.getElementById("trade-offer-input");
const tradeFeedback = document.getElementById("trade-feedback");
const tradeActions = document.getElementById("trade-actions");

if (cardCloseBtn && cardModal) {
  cardCloseBtn.addEventListener("click", function() {
    cardModal.style.display = "none";
  });
}

function setStatusMessage(prefix, highlight, suffix) {
  if (!resultText) return;
  resultText.textContent = "";
  if (prefix) resultText.appendChild(document.createTextNode(prefix));
  if (highlight) {
    const strongEl = document.createElement("strong");
    strongEl.textContent = highlight;
    resultText.appendChild(strongEl);
  }
  if (suffix) resultText.appendChild(document.createTextNode(suffix));
}

function hasFullColorSet(playerId, groupName) {
  if (!groupName || groupName === "railroad" || groupName === "utility") return false;
  const groupSpaces = spaces.filter(function(s) {
    return s.group === groupName;
  });
  return groupSpaces.every(function(s) {
    return s.owner === playerId;
  });
}

function calculateCurrentRent(space) {
  if (space.owner === null || space.price === 0) return 0;

  if (space.group === "railroad") {
    const rrCount = spaces.filter(function(s) {
      return s.group === "railroad" && s.owner === space.owner;
    }).length;
    return space.rents[Math.min(rrCount - 1, 3)];
  }

  if (space.group === "utility") {
    const utilCount = spaces.filter(function(s) {
      return s.group === "utility" && s.owner === space.owner;
    }).length;
    return utilCount >= 2 ? space.rents[1] : space.rents[0];
  }

  if (space.houses > 0) {
    return space.rents[space.houses];
  }

  if (hasFullColorSet(space.owner, space.group)) {
    return space.rents[0] * 2;
  }

  return space.rents[0];
}

function showDeedCard(spaceIndex) {
  const space = spaces[spaceIndex];
  if (!cardModal || !cardHeader || !cardBody) return;

  const ownerName = space.owner !== null ? players[space.owner].name : "Unowned ($" + space.price + ")";
if (space.price === 0) {
cardModal.classList.remove("deed-style");
cardHeader.style.display = "block";
cardHeader.textContent = space.name;
cardHeader.style.backgroundColor = "#cde6d0";
cardHeader.style.color = "#111";
cardBody.textContent = space.sub || "Special Board Space";
cardModal.style.display = "block";
return;
}
cardModal.classList.add("deed-style");
cardHeader.style.display = "none";
cardBody.textContent = "";
const frame = document.createElement("div");
frame.style.border = "2px solid #111";
frame.style.padding = "7px 8px";
frame.style.background = "#fff";
frame.style.color = "#111";
function addRow(leftText, rightText, isActive) {
const row = document.createElement("div");
row.style.display = "flex";
row.style.justifyContent = "space-between";
row.style.fontSize = "10.5px";
row.style.padding = "1.5px 6px";
row.style.borderRadius = "3px";
if (isActive) {
row.style.background = "#d8f3dc";
row.style.fontWeight = "800";
}
const left = document.createElement("span");
left.textContent = leftText;
const right = document.createElement("span");
right.textContent = rightText;
row.appendChild(left);
row.appendChild(right);
frame.appendChild(row);
}
function addCenterLine(text, fontSize, isBold, isActive) {
const line = document.createElement("div");
line.textContent = text;
line.style.fontSize = fontSize || "10px";
line.style.margin = "2px 0";
if (isBold) line.style.fontWeight = "800";
if (isActive) {
line.style.background = "#d8f3dc";
line.style.fontWeight = "800";
line.style.borderRadius = "3px";
}
frame.appendChild(line);
}
if (space.group === "railroad") {
const rrCount = space.owner !== null
? spaces.filter(function(s) { return s.group === "railroad" && s.owner === space.owner; }).length
: 0;
const badge = document.createElement("div");
badge.textContent = space.name;
badge.style.fontSize = "11px";
badge.style.fontWeight = "900";
badge.style.letterSpacing = "1.2px";
badge.style.borderTop = "2px solid #111";
badge.style.borderBottom = "2px solid #111";
badge.style.padding = "4px 0";
badge.style.marginBottom = "6px";
frame.appendChild(badge);
addRow("Rent", "$25.", rrCount === 1);
addRow("If 2 Railroads owned", "$50.", rrCount === 2);
addRow("If 3 Railroads owned", "$100.", rrCount === 3);
addRow("If 4 Railroads owned", "$200.", rrCount === 4);
addRow("Mortgage Value", "$100.", false);
} else if (space.group === "utility") {
const utilCount = space.owner !== null
? spaces.filter(function(s) { return s.group === "utility" && s.owner === space.owner; }).length
: 0;
const badge = document.createElement("div");
badge.textContent = space.name;
badge.style.fontSize = "11px";
badge.style.fontWeight = "900";
badge.style.letterSpacing = "1.2px";
badge.style.borderTop = "2px solid #111";
badge.style.borderBottom = "2px solid #111";
badge.style.padding = "4px 0";
badge.style.marginBottom = "6px";
frame.appendChild(badge);
addCenterLine("If 1 Utility is owned, rent is $20.", "10px", utilCount === 1, utilCount === 1);
addCenterLine("If both Utilities are owned, rent is $50.", "10px", utilCount >= 2, utilCount >= 2);
addRow("Mortgage Value", "$75.", false);
} else {
const darkBg = space.color === "#00008B" || space.color === "#333" || space.color === "#8B4513";
const fullSet = space.owner !== null && hasFullColorSet(space.owner, space.group);
const mortgageVal = Math.floor(space.price / 2);
const baseRentDisplay = fullSet && space.houses === 0 ? space.rents[0] * 2 : space.rents[0];
const banner = document.createElement("div");
banner.style.border = "2px solid #111";
banner.style.padding = "5px 4px";
banner.style.background = space.color;
banner.style.color = darkBg ? "#ffffff" : "#111111";
banner.style.marginBottom = "5px";
const sub = document.createElement("div");
sub.textContent = "TITLE DEED";
sub.style.fontSize = "8px";
sub.style.fontWeight = "800";
sub.style.letterSpacing = "1px";
const title = document.createElement("div");
title.textContent = space.name;
title.style.fontSize = "13px";
title.style.fontWeight = "900";
title.style.textTransform = "uppercase";
banner.appendChild(sub);
banner.appendChild(title);
frame.appendChild(banner);
addCenterLine("RENT $" + baseRentDisplay + "." + (fullSet && space.houses === 0 ? " (2x Set)" : ""), "11.5px", true, space.houses === 0);
addRow("With 1 House", "$ " + space.rents[1] + ".", space.houses === 1);
addRow("With 2 Houses", "$ " + space.rents[2] + ".", space.houses === 2);
addRow("With 3 Houses", "$ " + space.rents[3] + ".", space.houses === 3);
addRow("With 4 Houses", "$ " + space.rents[4] + ".", space.houses === 4);
addCenterLine("With HOTEL $" + space.rents[5] + ".", "10.5px", false, space.houses === 5);
addCenterLine("Mortgage Value $" + mortgageVal + ".", "10px", false, false);
addCenterLine("Houses cost $" + space.houseCost + ". each", "10px", false, false);
addCenterLine("Hotels, $" + space.houseCost + ". plus 4 houses", "10px", false, false);
addCenterLine("If a player owns ALL the Lots of any Color-Group, the rent is Doubled on Unimproved Lots in that group.", "7.5px", false, false);
}
addCenterLine("Owner: " + ownerName, "9px", true, false);
cardBody.appendChild(frame);
cardModal.style.display = "block";
}
function getGridInfo(index) {
if (index === 0) return { row: 11, col: 11, side: "corner" };
if (index < 10) return { row: 11, col: 11 - index, side: "side-bottom" };
if (index === 10) return { row: 11, col: 1, side: "corner" };
if (index < 20) return { row: 11 - (index - 10), col: 1, side: "side-left" };
if (index === 20) return { row: 1, col: 1, side: "corner" };
if (index < 30) return { row: 1, col: index - 19, side: "side-top" };
if (index === 30) return { row: 1, col: 11, side: "corner" };
return { row: index - 29, col: 11, side: "side-right" };
}
spaces.forEach(function(space, index) {
space.owner = null;
space.houses = 0;
const div = document.createElement("div");
const info = getGridInfo(index);
div.className = "space " + info.side;
div.id = "space-" + index;
div.style.gridRow = info.row;
div.style.gridColumn = info.col;
const inner = document.createElement("div");
inner.className = "space-inner";
if (space.color) {
const bar = document.createElement("div");
bar.className = "color-bar";
bar.id = "bar-" + index;
bar.style.backgroundColor = space.color;
inner.appendChild(bar);
}
const label = document.createElement("div");
label.className = "space-name";
label.textContent = space.name;
inner.appendChild(label);
if (space.sub) {
const sub = document.createElement("div");
sub.className = "price-tag";
sub.textContent = space.sub;
inner.appendChild(sub);
}
if (space.price > 0) {
const price = document.createElement("div");
price.className = "price-tag";
price.textContent = "$" + space.price;
inner.appendChild(price);
}
div.addEventListener("click", function() {
showDeedCard(index);
});
div.appendChild(inner);
board.appendChild(div);
});
players.forEach(function(player) {
const token = document.createElement("div");
token.className = "token token-" + player.id;
token.style.backgroundColor = player.color;
player.tokenEl = token;
document.getElementById("space-0").appendChild(token);
});
function renderBuildings(spaceIndex) {
const space = spaces[spaceIndex];
const bar = document.getElementById("bar-" + spaceIndex);
if (!bar) return;
bar.textContent = "";
if (space.houses === 5) {
const hotel = document.createElement("div");
hotel.className = "hotel-icon";
bar.appendChild(hotel);
} else {
for (let i = 0; i < space.houses; i++) {
const house = document.createElement("div");
house.className = "house-icon";
bar.appendChild(house);
}
}
}
function saveGame() {
if (isLoadingSave) return;
try {
const saveData = {
currentPlayerIndex: currentPlayerIndex,
players: players.map(function(p) {
return { id: p.id, pos: p.pos, cash: p.cash };
}),
spaces: spaces.map(function(s) {
return { owner: s.owner, houses: s.houses };
})
};
window.localStorage.setItem("monopoly_save_v1", JSON.stringify(saveData));
if (saveIndicator) {
saveIndicator.textContent = "Saved ✓";
saveIndicator.style.color = "#2b9348";
}
} catch (err) {
if (saveIndicator) {
saveIndicator.textContent = "Save Blocked";
saveIndicator.style.color = "#d62828";
}
}
}
function loadGame() {
let raw = null;
try {
raw = window.localStorage.getItem("monopoly_save_v1");
} catch (err) {
return false;
}
if (!raw) return false;
try {
isLoadingSave = true;
const data = JSON.parse(raw);
currentPlayerIndex = 0;
if (Array.isArray(data.players)) {
data.players.forEach(function(savedP, idx) {
if (players[idx]) {
players[idx].pos = Number(savedP.pos) || 0;
players[idx].cash = Number(savedP.cash);
const targetSpace = document.getElementById("space-" + players[idx].pos);
if (targetSpace && players[idx].tokenEl) {
targetSpace.appendChild(players[idx].tokenEl);
}
}
});
}
if (Array.isArray(data.spaces)) {
data.spaces.forEach(function(savedS, idx) {
if (spaces[idx]) {
spaces[idx].owner = savedS.owner;
spaces[idx].houses = Number(savedS.houses) || 0;
const spaceEl = document.getElementById("space-" + idx);
if (savedS.owner !== null && spaceEl && players[savedS.owner]) {
spaceEl.style.boxShadow = "inset 0 0 0 3px " + players[savedS.owner].color;
}
renderBuildings(idx);
}
});
}
isLoadingSave = false;
setStatusMessage("Welcome back! ", "Saved game restored.", "");
if (saveIndicator) {
saveIndicator.textContent = "Save Loaded ✓";
}
return true;
} catch (e) {
isLoadingSave = false;
return false;
}
}
function updateScoreboard() {
if (!scoreboard) return;
scoreboard.textContent = "";
players.forEach(function(player, idx) {
const pill = document.createElement("div");
pill.className = "player-pill" + (idx === currentPlayerIndex ? " active-turn" : "");
const leftSpan = document.createElement("span");
const dotSpan = document.createElement("span");
dotSpan.className = "pill-dot";
dotSpan.style.background = player.color;
leftSpan.appendChild(dotSpan);
leftSpan.appendChild(document.createTextNode(player.name));
const rightSpan = document.createElement("span");
rightSpan.textContent = "$" + player.cash.toLocaleString();
pill.appendChild(leftSpan);
pill.appendChild(rightSpan);
scoreboard.appendChild(pill);
});
if (ownedList) {
ownedList.textContent = "";
const humanIndices = Array.of();
spaces.forEach(function(s, idx) {
if (s.owner === 0) humanIndices.push(idx);
});
if (humanIndices.length === 0) {
ownedList.textContent = "None yet";
} else {
humanIndices.forEach(function(idx) {
const s = spaces[idx];
const chip = document.createElement("span");
chip.className = "deed-chip";
const swatch = document.createElement("span");
swatch.className = "deed-swatch";
swatch.style.background = s.color || "#999";
const setStar = hasFullColorSet(0, s.group) ? " *" : "";
chip.appendChild(swatch);
chip.appendChild(document.createTextNode(s.name + setStar));
chip.addEventListener("click", function() {
showDeedCard(idx);
});
ownedList.appendChild(chip);
});
}
}
saveGame();
}
const hadSave = loadGame();
updateScoreboard();
const dotPatterns = {
1: Array.of(4),
2: Array.of(0, 8),
3: Array.of(0, 4, 8),
4: Array.of(0, 2, 6, 8),
5: Array.of(0, 2, 4, 6, 8),
6: Array.of(0, 2, 3, 5, 6, 8)
};
function drawDie(dieId, number) {
const dieEl = document.getElementById(dieId);
if (!dieEl) return;
const dots = dieEl.querySelectorAll(".dot");
dots.forEach(function(dot, index) {
dot.classList.toggle("show", dotPatterns[number].includes(index));
});
}
drawDie("die1", 1);
drawDie("die2", 1);
function updateHumanButtons() {
const human = players[0];
const currentSpace = spaces[human.pos];
if (buyBtn) {
if (currentSpace.price > 0 && currentSpace.owner === null && human.cash >= currentSpace.price) {
buyBtn.disabled = false;
buyBtn.textContent = "Buy ($" + currentSpace.price + ")";
} else {
buyBtn.disabled = true;
buyBtn.textContent = "Buy";
}
}
if (buildBtn) {
const ownsSet = hasFullColorSet(0, currentSpace.group);
if (currentSpace.owner === 0 && ownsSet && currentSpace.houseCost > 0 && currentSpace.houses < 5 && human.cash >= currentSpace.houseCost) {
buildBtn.disabled = false;
const label = currentSpace.houses === 4 ? "Hotel" : "House";
buildBtn.textContent = "Build " + label + " ($" + currentSpace.houseCost + ")";
} else {
buildBtn.disabled = true;
buildBtn.textContent = currentSpace.houses === 5 ? "Hotel Max" : "Build";
}
}
}
if (hadSave) {
updateHumanButtons();
}
function transferProperty(newOwnerId, spaceIndex) {
const space = spaces[spaceIndex];
space.owner = newOwnerId;
const color = players[newOwnerId].color;
document.getElementById("space-" + spaceIndex).style.boxShadow = "inset 0 0 0 3px " + color;
updateScoreboard();
}
function buyPropertyForPlayer(player, spaceIndex) {
const space = spaces[spaceIndex];
if (space.price > 0 && space.owner === null && player.cash >= space.price) {
player.cash -= space.price;
transferProperty(player.id, spaceIndex);
return true;
}
return false;
}
function buildHouseForPlayer(player, spaceIndex) {
const space = spaces[spaceIndex];
if (space.owner === player.id && hasFullColorSet(player.id, space.group) && space.houseCost > 0 && space.houses < 5 && player.cash >= space.houseCost) {
player.cash -= space.houseCost;
space.houses++;
renderBuildings(spaceIndex);
updateScoreboard();
return true;
}
return false;
}
function shouldCpuBuy(player, space) {
if (space.price <= 0 || space.owner !== null || player.cash < space.price) {
return false;
}
const cashAfterPurchase = player.cash - space.price;
const alreadyOwnsSameGroup = spaces.some(function(s) {
return s.group && s.group === space.group && s.owner === player.id;
});
if (alreadyOwnsSameGroup && cashAfterPurchase >= 60) {
return true;
}
if (cashAfterPurchase < player.minReserve) {
return false;
}
return Math.random() <= player.buyChance;
}
function handleLanding(player, onDone) {
const currentSpace = spaces[player.pos];
if (currentSpace.name === "Income Tax") {
player.cash -= 200;
updateScoreboard();
setStatusMessage("", player.name, " paid $200 Income Tax.");
} else if (currentSpace.name === "Luxury Tax") {
player.cash -= 100;
updateScoreboard();
setStatusMessage("", player.name, " paid $100 Luxury Tax.");
} else if (currentSpace.name === "GO TO JAIL") {
player.pos = 10;
document.getElementById("space-10").appendChild(player.tokenEl);
updateScoreboard();
setStatusMessage("", player.name, " was sent to JAIL!");
} else if (currentSpace.price > 0 && currentSpace.owner !== null && currentSpace.owner !== player.id) {
const owner = players[currentSpace.owner];
const rent = calculateCurrentRent(currentSpace);
player.cash -= rent;
owner.cash += rent;
updateScoreboard();
setStatusMessage(player.name + " paid ", "$" + rent, " rent to " + owner.name + "!");
} else if (currentSpace.name === "Chance" || currentSpace.name === "Community Chest") {
const isChance = currentSpace.name === "Chance";
const deck = isChance ? chanceCards : chestCards;
const card = deck[Math.floor(Math.random() * deck.length)];
if (!player.isCPU && cardModal && cardHeader && cardBody) {
cardModal.classList.remove("deed-style");
cardHeader.style.display = "block";
cardHeader.textContent = isChance ? "CHANCE" : "COMMUNITY CHEST";
cardHeader.style.backgroundColor = isChance ? "#ff9f1c" : "#87CEEB";
cardHeader.style.color = "#111";
cardBody.textContent = card.text;
cardModal.style.display = "block";
} else {
setStatusMessage("", player.name, " drew: " + card.text);
}
if (card.action === "cash") {
player.cash += card.amount;
updateScoreboard();
} else if (card.action === "move") {
if (card.collectGo && card.target <= player.pos) {
player.cash += 200;
}
player.pos = card.target;
document.getElementById("space-" + player.pos).appendChild(player.tokenEl);
updateScoreboard();
}
}
if (!player.isCPU) {
updateHumanButtons();
if (endTurnBtn) endTurnBtn.disabled = false;
} else {
setTimeout(function() {
const landed = spaces[player.pos];
if (landed.price > 0 && landed.owner === null) {
if (shouldCpuBuy(player, landed)) {
buyPropertyForPlayer(player, player.pos);
setStatusMessage(player.name + " decided to buy ", landed.name, "!");
} else {
setStatusMessage(player.name + " passed on ", landed.name, " (saving cash).");
}
} else if (landed.owner === player.id && hasFullColorSet(player.id, landed.group) && landed.houseCost > 0 && landed.houses < 5 && player.cash >= landed.houseCost + player.minReserve) {
buildHouseForPlayer(player, player.pos);
const builtLabel = landed.houses === 5 ? "a Hotel" : "a House";
setStatusMessage(player.name + " built " + builtLabel + " on ", landed.name, "!");
}
if (onDone) {
setTimeout(onDone, 750);
}
}, 550);
}
}
function movePlayerStepByStep(player, steps, onDone) {
let stepsLeft = steps;
let passedGo = false;
const stepInterval = setInterval(function() {
player.pos++;
if (player.pos >= 40) {
player.pos = 0;
player.cash += 200;
passedGo = true;
updateScoreboard();
}
const landedEl = document.getElementById("space-" + player.pos);
landedEl.appendChild(player.tokenEl);
player.tokenEl.classList.add("hop");
setTimeout(function() {
player.tokenEl.classList.remove("hop");
}, 130);
stepsLeft--;
if (stepsLeft === 0) {
clearInterval(stepInterval);
landedEl.classList.add("landing-flash");
setTimeout(function() {
landedEl.classList.remove("landing-flash");
}, 700);
const currentSpace = spaces[player.pos];
const passedGoMsg = passedGo ? " (+$200 Passed GO!)" : "";
setStatusMessage(
player.name + " rolled " + steps + " — ", currentSpace.name, passedGoMsg);
handleLanding(player, onDone);
}
}, 190);
}
function rollForPlayer(player, onDone) {
const die1El = document.getElementById("die1");
const die2El = document.getElementById("die2");
if (cardModal) cardModal.style.display = "none";
die1El.classList.add("rolling");
die2El.classList.add("rolling");
const tumbleInterval = setInterval(function() {
drawDie("die1", Math.floor(Math.random() * 6) + 1);
drawDie("die2", Math.floor(Math.random() * 6) + 1);
}, 70);
setTimeout(function() {
clearInterval(tumbleInterval);
die1El.classList.remove("rolling");
die2El.classList.remove("rolling");
const die1 = Math.floor(Math.random() * 6) + 1;
const die2 = Math.floor(Math.random() * 6) + 1;
const total = die1 + die2;
drawDie("die1", die1);
drawDie("die2", die2);
setStatusMessage("", player.name, " moving " + total + " spaces...");
movePlayerStepByStep(player, total, onDone);
}, 600);
}
function advanceTurn() {
currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
updateScoreboard();
const activePlayer = players[currentPlayerIndex];
if (activePlayer.isCPU) {
rollBtn.disabled = true;
if (buyBtn) buyBtn.disabled = true;
if (buildBtn) buildBtn.disabled = true;
if (tradeBtn) tradeBtn.disabled = true;
if (endTurnBtn) endTurnBtn.disabled = true;
setStatusMessage("", activePlayer.name + "'s", " turn...");
setTimeout(function() {
rollForPlayer(activePlayer, advanceTurn);
}, 600);
} else {
rollBtn.disabled = false;
if (buyBtn) buyBtn.disabled = true;
if (buildBtn) buildBtn.disabled = true;
if (tradeBtn) tradeBtn.disabled = false;
if (endTurnBtn) endTurnBtn.disabled = true;
setStatusMessage("Your turn! Click ", "Roll Dice", " or Trade.");
}
}
rollBtn.addEventListener("click", function() {
if (currentPlayerIndex !== 0) return;
rollBtn.disabled = true;
if (buyBtn) buyBtn.disabled = true;
if (buildBtn) buildBtn.disabled = true;
if (endTurnBtn) endTurnBtn.disabled = true;
rollForPlayer(players[0], null);
});
if (buyBtn) {
buyBtn.addEventListener("click", function() {
const human = players[0];
if (buyPropertyForPlayer(human, human.pos)) {
updateHumanButtons();
const space = spaces[human.pos];
if (hasFullColorSet(0, space.group)) {
setStatusMessage("Full ", space.group.toUpperCase(), " set! You can now build houses!");
}
}
});
}
if (buildBtn) {
buildBtn.addEventListener("click", function() {
const human = players[0];
if (buildHouseForPlayer(human, human.pos)) {
const space = spaces[human.pos];
const builtName = space.houses === 5 ? "a Hotel" : "House #" + space.houses;
setStatusMessage("Built " + builtName + " on ", space.name, "!");
updateHumanButtons();
}
});
}
if (endTurnBtn) {
endTurnBtn.addEventListener("click", function() {
if (currentPlayerIndex === 0) {
advanceTurn();
}
});
}
if (saveBtn) {
saveBtn.addEventListener("click", function() {
saveGame();
setStatusMessage("Progress ", "manually saved!", "");
});
}
if (resetBtn) {
resetBtn.addEventListener("click", function() {
try {
window.localStorage.removeItem("monopoly_save_v1");
} catch (e) {}
location.reload();
});
}
function resetTradeButtons() {
if (!tradeActions) return;
tradeActions.textContent = "";
const sendBtn = document.createElement("button");
sendBtn.id = "send-offer-btn";
sendBtn.textContent = "Send Offer";
sendBtn.style.backgroundColor = "#2a9d8f";
sendBtn.style.color = "#fff";
sendBtn.addEventListener("click", evaluateTradeOffer);
const cancelBtn = document.createElement("button");
cancelBtn.id = "close-trade-btn";
cancelBtn.textContent = "Cancel";
cancelBtn.style.backgroundColor = "#6c757d";
cancelBtn.style.color = "#fff";
cancelBtn.addEventListener("click", function() {
if (tradeModal) tradeModal.style.display = "none";
});
tradeActions.appendChild(sendBtn);
tradeActions.appendChild(cancelBtn);
}
function populateTradeProperties() {
if (!tradeCpuSelect || !tradePropSelect) return;
const cpuId = Number(tradeCpuSelect.value);
tradePropSelect.textContent = "";
const cpuProps = Array.of();
spaces.forEach(function(s, idx) {
if (s.owner === cpuId && s.houses === 0) {
cpuProps.push({ idx: idx, space: s });
}
});
if (cpuProps.length === 0) {
const opt = document.createElement("option");
opt.value = "";
opt.textContent = "No tradable properties";
tradePropSelect.appendChild(opt);
} else {
cpuProps.forEach(function(item) {
const opt = document.createElement("option");
opt.value = item.idx;
opt.textContent = item.space.name + " (Worth $" + item.space.price + ")";
tradePropSelect.appendChild(opt);
});
if (tradeOfferInput) {
tradeOfferInput.value = Math.round(cpuProps[0].space.price * 1.25);
}
}
}
function completeTrade(cpu, propIndex, agreedPrice) {
const human = players[0];
if (human.cash < agreedPrice) {
if (tradeFeedback) tradeFeedback.textContent = "You do not have enough cash!";
return;
}
human.cash -= agreedPrice;
cpu.cash += agreedPrice;
transferProperty(0, propIndex);
updateHumanButtons();
if (tradeModal) tradeModal.style.display = "none";
setStatusMessage("Trade complete! Bought ", spaces[propIndex].name, " for $" + agreedPrice + "!");
}
function evaluateTradeOffer() {
if (!tradePropSelect || !tradePropSelect.value) {
if (tradeFeedback) tradeFeedback.textContent = "Pick a property first.";
return;
}
const cpuId = Number(tradeCpuSelect.value);
const cpu = players[cpuId];
const propIndex = Number(tradePropSelect.value);
const space = spaces[propIndex];
const offer = Number(tradeOfferInput.value);
const human = players[0];
if (offer <= 0 || offer > human.cash) {
if (tradeFeedback) tradeFeedback.textContent = "Enter an offer up to your cash ($" + human.cash + ").";
return;
}
const cpuHasSet = hasFullColorSet(cpuId, space.group);
const humanWouldGetSet = spaces.filter(function(s) {
return s.group === space.group && s.owner !== 0;
}).length === 1;
if (cpuHasSet || offer < space.price * 0.85) {
if (tradeFeedback) tradeFeedback.textContent = cpu.name + ": No deal! That offer is too low for " + space.name + ".";
return;
}
const targetPrice = Math.round(space.price * (humanWouldGetSet ? 1.65 : 1.2));
if (offer >= targetPrice) {
if (tradeFeedback) tradeFeedback.textContent = cpu.name + ": Deal! I accept $" + offer + ".";
setTimeout(function() {
completeTrade(cpu, propIndex, offer);
}, 650);
} else {
if (tradeFeedback) tradeFeedback.textContent = cpu.name + ": Raise it to $" + targetPrice + " and it is yours!";
if (tradeActions) {
tradeActions.textContent = "";
const acceptBtn = document.createElement("button");
acceptBtn.textContent = "Accept $" + targetPrice;
acceptBtn.style.backgroundColor = "#2b9348";
acceptBtn.style.color = "#fff";
acceptBtn.addEventListener("click", function() {
completeTrade(cpu, propIndex, targetPrice);
});
const walkBtn = document.createElement("button");
walkBtn.textContent = "Walk Away";
walkBtn.style.backgroundColor = "#6c757d";
walkBtn.style.color = "#fff";
walkBtn.addEventListener("click", function() {
if (tradeModal) tradeModal.style.display = "none";
});
tradeActions.appendChild(acceptBtn);
tradeActions.appendChild(walkBtn);
}
}
}
if (tradeBtn) {
tradeBtn.addEventListener("click", function() {
if (currentPlayerIndex !== 0) return;
if (cardModal) cardModal.style.display = "none";
if (!tradeModal || !tradeCpuSelect) return;
tradeCpuSelect.textContent = "";
players.slice(1).forEach(function(cpu) {
const opt = document.createElement("option");
opt.value = cpu.id;
opt.textContent = cpu.name + " ($" + cpu.cash + ")";
tradeCpuSelect.appendChild(opt);
});
if (tradeFeedback) tradeFeedback.textContent = "";
resetTradeButtons();
populateTradeProperties();
tradeModal.style.display = "block";
});
}
if (tradeCpuSelect) {
tradeCpuSelect.addEventListener("change", function() {
if (tradeFeedback) tradeFeedback.textContent = "";
resetTradeButtons();
populateTradeProperties();
});
}
if (tradePropSelect) {
tradePropSelect.addEventListener("change", function() {
if (tradeFeedback) tradeFeedback.textContent = "";
resetTradeButtons();
if (tradePropSelect.value && tradeOfferInput) {
const s = spaces[Number(tradePropSelect.value)];
tradeOfferInput.value = Math.round(s.price * 1.25);
}
});
}