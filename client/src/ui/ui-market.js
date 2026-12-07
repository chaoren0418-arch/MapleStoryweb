import { replaceIcons, drawItemCount } from "./ui-icons.js";
import { openMarketForm, closeMarketForm } from "./ui-market-form.js";
import { itemTooltip } from "./ui-tooltip.js";
import { t } from "../online/i18n.js";

const TABS = [
  ["sale", t.market.tabs.sale],
  ["wanted", t.market.tabs.wanted],
  ["auction", t.market.tabs.auction],
  ["mine", t.market.tabs.mine],
  ["guide", t.market.tabs.guide],
];

/** Original ITC800×600 chrome and 20px listing rows; browser forms are documented adaptations. */
export function layoutMarket(panel, service) {
  panel.market = service;
  panel.noDrag = true;
  panel.nativeClose = true;
  panel.marketInventoryType = 2;
  panel.marketInventoryPage = 0;
  panel.marketTransferPage = 0;
  panel.marketSelected = null;
  panel.marketButtons = [];
  panel.marketBase = panel.image("Base/backgrnd", 0, 0);
  panel.marketBase.container.zIndex = -10;
  panel.image("Base/Preview/0", 17, 33);
  const portrait = panel.owner.hooks.tradePortrait(panel, { x: 126, y: 131 });
  portrait.useSurfaceClock();
  panel.cleanups.push(() => portrait.destroy());
  text(panel, service.store.profile.name, [80, 171, 150], "#213b55");
  text(panel, "OpenMS", [80, 152, 150], "#213b55");
  panel.marketNx = text(panel, "", [349, 531, 105], "#213b55");
  panel.marketPoints = text(panel, "", [349, 552, 105], "#213b55");
  panel.marketMeso = text(panel, "", [349, 574, 105], "#213b55");
  composeControls(panel);
  composeCategories(panel);
  panel.marketBody = panel.contentArea(277, 151, 499, 320);
  panel.marketBody.style.overflow = "hidden";
  panel.marketStatus = text(panel, "", [278, 486, 490]);
  panel.marketStatus.setAttribute("role", "status");
  panel.marketStatus.style.whiteSpace = "normal";
  const unsubscribe = service.subscribe(() => refreshMarket(panel));
  panel.cleanups.push(() => {
    unsubscribe();
    service.destroy();
    closeMarketForm(panel);
  });
  panel.localRefresh = () => refreshMarket(panel);
  refreshMarket(panel);
  void service.read();
  // 燒字繁中覆蓋惰性載入：首次開拍賣場才 fetch+decode（~0.35 MiB）。載入完成後換 chrome／鈕貼圖，
  // 並迫使重建 chrome 以套用台版分頁／分類列（覆蓋首開時 chrome 多半已以英文建好）。缺檔退回英文。
  panel.owner.ensureMarketOverlay().then(() => {
    if (panel.disposed || !panel.owner.tmsMarket) return;
    applyMarketTms(panel);
    panel.marketValue = null;
    refreshMarket(panel);
  });
}

function text(panel, value, [x, y, width], color = "#fff") {
  const element = panel.text(value, x, y, { width });
  element.style.cssText += `;font:12px/18px Arial,sans-serif;color:${color};overflow:hidden;white-space:nowrap;text-overflow:ellipsis;`;
  return element;
}

function hit(panel, label, rect, action) {
  const button = panel.localButton(label, rect.x, rect.y, action);
  button.setAttribute("aria-label", label);
  button.style.cssText += `;width:${rect.width}px;height:${rect.height}px;border:0;padding:0;background:transparent;color:transparent;box-shadow:none;`;
  return button;
}

/** Create a baked ITC button and record it so the lazy繁中 overlay can swapButtonArt it later. */
function marketButton(panel, path, [x, y], options) {
  const control = panel.button(path, x, y, options);
  panel.marketButtons.push([path, control]);
  return control;
}

/**
 * 覆蓋載入後把拍賣場 chrome 整張與操作鈕換成台版繁中：Base/backgrnd（swapImageArt，800x600 同幾何、
 * 零位移）＋ 6 顆操作鈕（swapButtonArt，逐狀態幾何相符）。分頁/分類列（Tab/Sell-Tab）另於
 * refreshMarket 每次重建 chrome 時套用。只換一次（marketTmsApplied 旗標）。缺台版圖時保留英文。
 */
function applyMarketTms(panel) {
  const tms = panel.owner.tmsMarket;
  if (!tms || panel.marketTmsApplied) return;
  panel.marketTmsApplied = true;
  const base = tms.images?.["Base/backgrnd"];
  if (base && panel.marketBase) panel.swapImageArt(panel.marketBase, base);
  for (const [path, control] of panel.marketButtons) {
    const art = tms.buttons?.[path];
    if (art) panel.swapButtonArt(control, art);
  }
}

function composeControls(panel) {
  for (let index = 0; index < TABS.length; index++) {
    const [tab, label] = TABS[index];
    hit(
      panel,
      label,
      {
        x: 276 + (index ? 130 + (index - 1) * 94 : 0),
        y: 39,
        width: index ? 94 : 126,
        height: 40,
      },
      () => selectTab(panel, tab),
    );
  }
  composeSearch(panel);
  marketButton(panel, "BtExit", [639, 543], {
    label: t.market.returnToGame,
    action: () => panel.owner.close("ITC"),
  });
  panel.localButton("‹", 282, 471, () =>
    panel.market.read({ page: Math.max(0, panel.market.query.page - 1) }),
  );
  panel.localButton("›", 312, 471, () => {
    if (panel.market.value.more) {
      void panel.market.read({ page: panel.market.query.page + 1 });
    }
  });
  const cart = panel.localButton(t.market.cart, 360, 472, () =>
    selectTab(panel, "cart"),
  );
  cart.setAttribute("aria-label", t.market.shoppingCart);
  panel.localButton(t.market.transfer, 409, 472, () =>
    selectTab(panel, "transfer"),
  );
  marketButton(panel, "Sell/BtBuy", [637, 474], {
    label: t.market.buySelected,
    action: () => actSelected(panel, "buy"),
  });
  marketButton(panel, "Auction/BtBid", [676, 474], {
    label: t.market.bidSelected,
    action: () => actSelected(panel, "bid"),
  });
  marketButton(panel, "Sell/BtShoppingBasket", [727, 474], {
    label: t.market.changeCartItem,
    action: () => actSelected(panel, "cart"),
  });
  marketButton(panel, "Sell/BtRegistration", [486, 548], {
    label: t.market.createWanted,
    action: () => openMarketForm(panel, null, true),
  });
  panel.localButton(t.market.refresh, 571, 548, () => panel.market.read());
  composeInventoryControls(panel);
}

function composeSearch(panel) {
  const details = panel.localButton(t.market.itemDetails, 390, 86, () => {
    void marketItemDetails(panel).catch((error) => panel.owner.report(error));
  });
  details.setAttribute("aria-label", t.market.selectedItemDetails);
  const input = document.createElement("input");
  input.setAttribute("aria-label", t.market.searchItems);
  input.maxLength = 64;
  input.style.cssText =
    "position:absolute;left:487px;top:86px;width:240px;height:18px;font:12px Arial";
  panel.element.append(input);
  marketButton(panel, "BtSearch", [734, 86], {
    label: t.market.search,
    action: () => panel.market.read({ query: input.value, page: 0 }),
  });
}

async function marketItemDetails(panel) {
  const listing = panel.marketSelected;
  if (!listing || panel.market.pending) return;
  const template = panel.owner.index.items[listing.itemId];
  const instance = listing.item;
  const projection = {
    store: {
      profile: { inventory: instance ? [instance] : [], equipment: [] },
    },
  };
  const content = itemTooltip(projection, template, listing.itemId, {
    uid: instance?.uid,
    quantity: listing.quantity,
  });
  const lines = [content.title, ...content.lines.map((line) => line.text)];
  appendInstanceDetails(lines, instance);
  if (listing.buyNow) lines.push(t.market.buyNow(listing.buyNow));
  await panel.owner.prompt({
    kind: "notice",
    text: lines.join("\n").replaceAll("\\n", "\n"),
    owner: panel,
  });
}

function appendInstanceDetails(lines, instance) {
  if (instance?.owner) lines.push(t.market.ownerInscription(instance.owner));
  if (
    instance &&
    instance.flags & (Math.floor(instance.id / 1000000) === 1 ? 16 : 2)
  ) {
    lines.push(t.market.untradeableAfter);
  }
  if (instance?.expiresAt) {
    lines.push(
      t.market.itemExpires(new Date(instance.expiresAt).toLocaleString()),
    );
  }
}

function composeCategories(panel) {
  for (const [category, label] of t.market.categories.entries()) {
    hit(
      panel,
      t.market.categoryAria(label),
      { x: 276 + category * 64, y: 107, width: 64, height: 18 },
      () => {
        if (!panel.marketForm) void panel.market.read({ category, page: 0 });
      },
    );
  }
  panel.marketClearCart = panel.localButton(t.market.clearCart, 279, 86, () => {
    if (!panel.marketForm) void runMarket(panel, { kind: "mts.cart.clear" });
  });
  panel.marketClearCart.setAttribute("aria-label", t.market.clearCart);
}

function composeInventoryControls(panel) {
  for (let type = 1; type <= 4; type++) {
    const button = panel.localButton(
      t.market.inventoryTabs[type - 1],
      19 + (type - 1) * 55,
      450,
      () => {
        panel.marketInventoryType = type;
        panel.marketInventoryPage = 0;
        refreshMarket(panel);
      },
    );
    button.style.cssText += ";font:10px Arial;padding:1px 3px;";
  }
  panel.localButton("‹", 159, 423, () => {
    panel.marketInventoryPage = Math.max(0, panel.marketInventoryPage - 1);
    refreshMarket(panel);
  });
  panel.localButton("›", 199, 423, () => {
    panel.marketInventoryPage = (panel.marketInventoryPage + 1) % 6;
    refreshMarket(panel);
  });
  panel.localButton("‹", 159, 317, () => {
    panel.marketTransferPage = Math.max(0, panel.marketTransferPage - 1);
    refreshMarket(panel);
  });
  panel.localButton("›", 199, 317, () => {
    panel.marketTransferPage = (panel.marketTransferPage + 1) % 4;
    refreshMarket(panel);
  });
}

function selectTab(panel, tab) {
  if (panel.market.pending || panel.marketForm) return;
  panel.marketGuide = tab === "guide";
  panel.marketSelected = null;
  if (panel.marketGuide) refreshMarket(panel);
  else void panel.market.read({ tab, page: 0 });
}

/**
 * 重建拍賣場頁面 chrome（分頁列 Tab/<active>、分類＋欄位標頭 Sell/Tab/<category>、列背景
 * Sell/backgrnd），並套用台版繁中貼圖（整張 swapImageArt、同幾何零位移；缺則退回英文）。
 */
function buildMarketChrome(panel, service) {
  panel.marketChrome?.destroy();
  const chrome = (panel.marketChrome = panel.layer("MTS page artwork"));
  chrome.root.zIndex = -5;
  panel.root.sortableChildren = true;
  const index = panel.marketGuide
    ? 5
    : Math.max(1, TABS.findIndex(([tab]) => tab === service.query.tab) + 1);
  const tabKey = `Tab/${["cart", "transfer"].includes(service.query.tab) ? 4 : index}`;
  const tab = chrome.image(tabKey, 273, 33);
  const sellTabKey = `Sell/Tab/${service.query.category}`;
  const sellTab = chrome.image(sellTabKey, 273, 104);
  chrome.image("Sell/backgrnd", 273, 151);
  const images = panel.owner.tmsMarket?.images;
  if (images?.[tabKey]) chrome.swapImageArt(tab, images[tabKey]);
  if (images?.[sellTabKey]) chrome.swapImageArt(sellTab, images[sellTabKey]);
}

function refreshMarket(panel) {
  if (panel.disposed || !marketPresentationChanged(panel)) return;
  const service = panel.market;
  panel.marketNx.textContent = String(
    service.store.profile.cash.balances.prepaid,
  );
  panel.marketMeso.textContent = String(service.store.profile.meso);
  panel.marketPoints.textContent = String(
    service.store.profile.cash.balances.points,
  );
  panel.marketClearCart.hidden = service.query.tab !== "cart";
  panel.marketStatus.textContent = service.pending
    ? t.market.updating
    : service.error || t.market.selectPrompt;
  buildMarketChrome(panel, service);
  panel.marketBody.replaceChildren();
  if (panel.marketGuide) renderGuide(panel);
  else renderRows(panel);
  refreshMarketIcons(panel);
  syncMarketControls(panel);
  panel.renderArtwork();
}

/** Field movement publications must not replace buttons or reload artwork under the pointer. */
function marketPresentationChanged(panel) {
  const service = panel.market;
  const revision = service.owner.transport.revisions.character;
  if (
    panel.marketRevision === revision &&
    panel.marketValue === service.value &&
    panel.marketQuery === service.query &&
    panel.marketWasPending === service.pending &&
    panel.marketError === service.error &&
    panel.marketType === panel.marketInventoryType &&
    panel.marketPage === panel.marketInventoryPage &&
    panel.marketDeliveryPage === panel.marketTransferPage &&
    panel.marketWasGuide === panel.marketGuide
  ) {
    return false;
  }
  panel.marketRevision = revision;
  panel.marketValue = service.value;
  panel.marketQuery = service.query;
  panel.marketWasPending = service.pending;
  panel.marketError = service.error;
  panel.marketType = panel.marketInventoryType;
  panel.marketPage = panel.marketInventoryPage;
  panel.marketDeliveryPage = panel.marketTransferPage;
  panel.marketWasGuide = panel.marketGuide;
  return true;
}

function syncMarketControls(panel) {
  for (const control of panel.controls) {
    control.setDisabled(panel.market.pending);
  }
  const buttons = panel.element.querySelectorAll("button");
  if (buttons.length > 160) throw new Error("MTS control capacity exceeded");
  for (const button of buttons) button.disabled = panel.market.pending;
}

function renderGuide(panel) {
  const prose = document.createElement("p");
  prose.style.cssText =
    "color:white;font:12px/20px Arial;padding:10px;white-space:pre-line";
  prose.textContent = t.market.guide;
  panel.marketBody.append(prose);
}

function renderRows(panel) {
  const service = panel.market;
  if (service.query.tab === "transfer") {
    for (const item of service.value.transfers.slice(
      service.query.page * 16,
      service.query.page * 16 + 16,
    )) {
      listingRow(
        panel,
        {
          itemId: item.id,
          quantity: item.count,
          ownerName: t.market.transferInventory,
          price: 0,
        },
        () => runMarket(panel, { kind: "mts.claim", uid: item.uid }),
      );
    }
    return;
  }
  for (const listing of service.value.listings) {
    listingRow(panel, listing, () => {
      panel.marketSelected = listing;
      panel.marketStatus.textContent = t.market.selectActions(
        panel.owner.index.items[listing.itemId].name,
      );
    });
  }
}

function listingRow(panel, listing, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.style.cssText =
    "display:grid;grid-template-columns:282px 83px 67px 1fr;gap:0;width:499px;height:20px;padding:0;border:0;background:transparent;text-align:left;color:white;font:12px/20px Arial;";
  const name =
    panel.owner.index.items[listing.itemId]?.name ?? String(listing.itemId);
  button.setAttribute(
    "aria-label",
    t.market.listingFrom(name, listing.quantity, listing.ownerName),
  );
  button.dataset.mtsListing = listing.id ?? "";
  for (const value of [
    `${name} × ${listing.quantity}`,
    listing.ownerName,
    String(listing.bid || listing.price),
    listing.expiresAt
      ? t.market.hours(
          Math.max(0, Math.ceil((listing.expiresAt - Date.now()) / 3600000)),
        )
      : t.market.claim,
  ]) {
    const label = document.createElement("span");
    label.textContent = value;
    label.style.cssText =
      "overflow:hidden;white-space:nowrap;text-overflow:ellipsis;padding-left:3px";
    button.append(label);
  }
  button.disabled = panel.market.pending;
  button.addEventListener("click", () => {
    Promise.resolve(action()).catch((error) => panel.owner.report(error));
  });
  panel.marketBody.append(button);
}

async function chooseListing(panel, listing) {
  if (panel.market.pending) return;
  if (listing.mine) {
    if (await confirm(panel, t.market.cancelListing)) {
      await runMarket(panel, { kind: "mts.cancel", listingId: listing.id });
    }
  } else if (listing.kind === "wanted") {
    const item = panel.market.store.profile.inventory.find(
      (item) => item.id === listing.itemId && item.count >= listing.quantity,
    );
    if (!item) {
      return panel.owner.prompt({
        kind: "notice",
        text: t.market.notEnoughQuantity,
        owner: panel,
      });
    }
    if (
      await confirm(
        panel,
        t.market.sellConfirm(listing.quantity, listing.price),
      )
    ) {
      await runMarket(panel, {
        kind: "mts.fulfill",
        listingId: listing.id,
        uid: item.uid,
      });
    }
  } else await purchaseListing(panel, listing);
}

function actSelected(panel, action) {
  const listing = panel.marketSelected;
  if (!listing || panel.market.pending) return;
  const task =
    action === "cart"
      ? runMarket(panel, {
          kind: "mts.cart",
          listingId: listing.id,
          add: panel.market.query.tab !== "cart",
        })
      : action === "bid"
        ? placeBid(panel, listing)
        : chooseListing(panel, listing);
  Promise.resolve(task).catch((error) => panel.owner.report(error));
}

async function purchaseListing(panel, listing) {
  const price = listing.kind === "auction" ? listing.buyNow : listing.price;
  if (!price) {
    return panel.owner.prompt({
      kind: "notice",
      text: t.market.noBuyNow,
      owner: panel,
    });
  }
  if (await confirm(panel, t.market.buyLot(price))) {
    return runMarket(panel, { kind: "mts.buy", listingId: listing.id, price });
  }
}

async function placeBid(panel, listing) {
  if (listing.kind !== "auction" || listing.mine) return;
  const minimum = listing.bid
    ? listing.bid + Math.max(1, Math.ceil(listing.bid * 0.05))
    : listing.price;
  const price = await panel.owner.prompt({
    kind: "number",
    text: t.market.bidPrompt,
    value: minimum,
    min: minimum,
    max: 100000000,
    owner: panel,
  });
  if (price !== null) {
    return runMarket(panel, { kind: "mts.bid", listingId: listing.id, price });
  }
}

function confirm(panel, message) {
  return panel.owner.prompt({ kind: "confirm", text: message, owner: panel });
}

async function runMarket(panel, action) {
  const result = await panel.market.run(action);
  if (!result.ok && !panel.disposed) {
    await panel.owner.prompt({
      kind: "notice",
      text: result.reason,
      owner: panel,
    });
  }
}

function refreshMarketIcons(panel) {
  const rows = [];
  const add = (item, index, y, action) =>
    rows.push({
      item,
      template: panel.owner.index.items[item.id],
      x: 19 + (index % 6) * 35,
      y: y + Math.floor(index / 6) * 35,
      action,
    });
  for (const [index, listing] of panel.market.value.owned
    .filter((entry) => entry.item)
    .slice(0, 12)
    .entries()) {
    add(listing.item, index, 235, () => chooseListing(panel, listing));
  }
  for (const [index, item] of panel.market.value.transfers
    .slice(panel.marketTransferPage * 12, panel.marketTransferPage * 12 + 12)
    .entries()) {
    add(item, index, 343, () =>
      runMarket(panel, { kind: "mts.claim", uid: item.uid }),
    );
  }
  const inventory = panel.market.store.profile.inventory
    .filter(
      (item) => Math.floor(item.id / 1000000) === panel.marketInventoryType,
    )
    .sort((a, b) => a.slot - b.slot);
  for (const [index, item] of inventory
    .slice(panel.marketInventoryPage * 18, panel.marketInventoryPage * 18 + 18)
    .entries()) {
    add(item, index, 478, () => openMarketForm(panel, item));
  }
  void replaceIcons(panel, rows, (layer, row) => {
    layer.image(row.template.iconPath, row.x, row.y);
    drawItemCount(layer, row.item.count, { x: row.x, y: row.y });
    const button = hit(
      layer,
      `${row.template.name} × ${row.item.count}`,
      { x: row.x, y: row.y, width: 32, height: 32 },
      () => {
        Promise.resolve(row.action()).catch((error) =>
          panel.owner.report(error),
        );
      },
    );
    button.disabled = panel.market.pending;
  });
}
