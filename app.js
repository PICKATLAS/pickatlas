const state = { products: [], language: "ko", category: "all", query: "" };
const copy = {
  ko: {
    navDiscover:"상품 둘러보기",navAbout:"소개",eyebrow:"SMART PICKS · CLEAR INFORMATION",
    heroTitle:"살 만한 가치가 있는 제품을<br>더 쉽게 발견하세요.",heroText:"PICKATLAS는 제품의 특징과 선택 기준을 정리해 현명한 쇼핑을 돕습니다.",
    heroCta:"상품 살펴보기",collectionEyebrow:"THE COLLECTION",collectionTitle:"추천 상품",searchLabel:"상품 검색",
    searchPlaceholder:"상품명 또는 키워드 검색",allCategories:"전체 카테고리",emptyTitle:"상품을 준비하고 있어요.",
    emptyText:"검토가 완료된 상품부터 이곳에 소개할 예정입니다.",aboutEyebrow:"ABOUT PICKATLAS",
    aboutTitle:"구매 전, 필요한 정보를 한곳에.",aboutText:"상품의 주요 특징과 선택할 때 살펴볼 점을 간결하게 정리합니다. 구매 전에는 판매 페이지에서 최신 가격과 상세 조건을 확인해 주세요.",
    disclosureTitle:"쿠팡 파트너스 활동 안내",disclosureText:"이 사이트는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.",
    viewProduct:"상품 정보 보기",noLink:"링크 준비 중",noResults:"검색 결과가 없습니다.",readMore:"자세히 보기",readLess:"간략히 보기"
  },
  en: {
    navDiscover:"Discover",navAbout:"About",eyebrow:"SMART PICKS · CLEAR INFORMATION",
    heroTitle:"Discover products<br>worth buying.",heroText:"PICKATLAS organizes product features and buying considerations to help you shop with clarity.",
    heroCta:"Explore products",collectionEyebrow:"THE COLLECTION",collectionTitle:"Featured picks",searchLabel:"Search products",
    searchPlaceholder:"Search by product or keyword",allCategories:"All categories",emptyTitle:"Curated picks are coming soon.",
    emptyText:"Products will appear here after review.",aboutEyebrow:"ABOUT PICKATLAS",
    aboutTitle:"Useful information before you buy.",aboutText:"We summarize key product features and what to consider when choosing. Check the seller's page for current prices and terms before purchasing.",
    disclosureTitle:"Coupang Partners Disclosure",disclosureText:"As a Coupang Partners participant, this site may earn a commission from qualifying purchases.",
    viewProduct:"View product",noLink:"Link coming soon",noResults:"No matching products.",readMore:"Read more",readLess:"Show less"
  }
};
const $ = (id) => document.getElementById(id);
function setLanguage(lang) {
  state.language = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (copy[lang][key]) el.innerHTML = copy[lang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = copy[lang][el.dataset.i18nPlaceholder] || "";
  });
  $("languageToggle").textContent = lang === "ko" ? "EN" : "KO";
  render();
}
function safeText(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function render() {
  const lang = state.language;
  const q = state.query.toLowerCase();
  const filtered = state.products.filter(p => {
    const categoryMatch = state.category === "all" || p.category === state.category;
    const searchable = [p.name, p.description, p.category, ...(p.tags || [])].join(" ").toLowerCase();
    return categoryMatch && searchable.includes(q);
  });
  $("productCount").textContent = `${filtered.length} ITEMS`;
  $("productGrid").innerHTML = filtered.map(p => {
    const name = lang === "en" ? (p.name_en || p.name) : p.name;
    const desc = lang === "en" ? (p.description_en || p.description) : p.description;
    const iframeUrl = typeof p.iframe_url === "string" && /^https:\/\/coupa\.ng\/[A-Za-z0-9]+$/.test(p.iframe_url) ? p.iframe_url : "";
    const image = p.image_url && /^https:\/\/[^\s]+$/i.test(p.image_url)
      ? `<img src="${safeText(p.image_url)}" alt="${safeText(name)}" loading="lazy">`
      : `<span>PICKATLAS</span>`;
    const widget = iframeUrl ? `<div class="coupang-widget"><iframe src="${safeText(iframeUrl)}" width="100%" height="390" frameborder="0" scrolling="no" referrerpolicy="unsafe-url" title="${safeText(name)} 쿠팡 상품 위젯" loading="lazy"></iframe></div>` : "";
    const options = Array.isArray(p.options) && p.options.length ? `<div class="product-options"><strong>${lang === "en" ? "Listed options" : "판매처 공개 옵션"}</strong><p>${p.options.map(safeText).join(" · ")}</p><small>${safeText(p.option_note || "")}</small></div>` : "";
    const specs = Array.isArray(p.specs) && p.specs.length ? `<ul class="product-specs">${p.specs.map(item => `<li>${safeText(item)}</li>`).join("")}</ul>` : "";
    const disclosure = `<p class="product-disclosure">${safeText(copy[lang].disclosureText)}</p>`;
    return `<article class="product-card"><div class="product-image coupang-product-image">${widget || image}</div><div class="product-info"><span class="product-category">${safeText(p.category || "PICK")}</span><h3>${safeText(name)}</h3><p class="product-description is-collapsed">${safeText(desc || "")}</p><button class="description-toggle" type="button" aria-expanded="false">${copy[lang].readMore}</button>${specs}${options}${disclosure}</div></article>`;
  }).join("");
  $("emptyState").style.display = filtered.length ? "none" : "block";
  if (state.products.length && !filtered.length) $("emptyState").querySelector("p").textContent = copy[lang].noResults;
  else $("emptyState").querySelector("p").textContent = copy[lang].emptyText;
}
function buildCategories() {
  const select = $("categoryFilter");
  const categories = [...new Set(state.products.map(p => p.category).filter(Boolean))];
  select.innerHTML = `<option value="all">${copy[state.language].allCategories}</option>` +
    categories.map(c => `<option value="${safeText(c)}">${safeText(c)}</option>`).join("");
}
async function init() {
  $("year").textContent = new Date().getFullYear();
  $("languageToggle").addEventListener("click", () => setLanguage(state.language === "ko" ? "en" : "ko"));
  $("searchInput").addEventListener("input", e => { state.query = e.target.value.trim(); render(); });
  $("categoryFilter").addEventListener("change", e => { state.category = e.target.value; render(); });
  $("productGrid").addEventListener("click", e => {
    const button = e.target.closest(".description-toggle");
    if (!button) return;
    const description = button.previousElementSibling;
    const expanded = button.getAttribute("aria-expanded") === "true";
    description.classList.toggle("is-collapsed", expanded);
    button.setAttribute("aria-expanded", String(!expanded));
    button.textContent = expanded ? copy[state.language].readMore : copy[state.language].readLess;
  });
  try {
    const response = await fetch("products.json", { cache: "no-store" });
    if (!response.ok) throw new Error("products.json unavailable");
    const data = await response.json();
    state.products = Array.isArray(data.products) ? data.products : [];
  } catch (error) {
    console.error(error);
    state.products = [];
  }
  buildCategories();
  setLanguage("ko");
}
init();