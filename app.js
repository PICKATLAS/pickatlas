const state={products:[],category:"all",query:"",language:"en"};
const copy={
 en:{trending:"Trending",categories:"Categories",about:"About",disclosure:"Disclosure",eyebrow:"CURATED GLOBALLY · PICKED THOUGHTFULLY",headline:"great discovery.",intro:"A considered selection of useful, interesting, and value-packed products from around the world.",explore:"Explore the picks",worth:"Worth<br>your attention.",title:"Trending discoveries",databaseNote:"Product listings are added after source, price, and promotion permissions are checked.",aboutTitle:"Find the useful. Skip the noise.",aboutText:"PICKATLAS helps you discover products worth a closer look, with clear information and transparent links.",disclosureTitle:"Affiliate disclosure",disclosureText:"Some links may be affiliate links. If you purchase through them, PICKATLAS may earn a commission at no additional cost to you."},
 ko:{trending:"인기 상품",categories:"카테고리",about:"소개",disclosure:"제휴 고지",eyebrow:"전 세계에서 찾고 · 신중하게 선정합니다",headline:"발견의 즐거움.",intro:"전 세계의 유용하고 흥미로우며 가치 있는 상품을 엄선해 소개합니다.",explore:"상품 둘러보기",worth:"주목할<br>가치가 있는 발견.",title:"주목할 만한 상품",databaseNote:"상품 출처, 가격, 홍보 권한을 확인한 뒤 상품을 등록합니다.",aboutTitle:"쓸모 있는 발견만, 불필요한 정보는 줄이고.",aboutText:"PICKATLAS는 명확한 정보와 투명한 링크로 살펴볼 가치가 있는 상품을 발견하도록 돕습니다.",disclosureTitle:"제휴 링크 고지",disclosureText:"일부 링크는 제휴 링크일 수 있습니다. 해당 링크를 통한 구매가 발생하면 PICKATLAS가 추가 비용 없이 수수료를 받을 수 있습니다."}
};
function t(key){return copy[state.language][key]||key}
function renderText(){document.documentElement.lang=state.language==="ko"?"ko":"en";document.querySelectorAll("[data-i18n]").forEach(el=>el.innerHTML=t(el.dataset.i18n));document.getElementById("language").textContent=state.language==="en"?"한국어":"English";document.getElementById("search").placeholder=state.language==="en"?"Search products...":"상품 검색..."}
function renderProducts(){
 const q=state.query.toLowerCase();
 const list=state.products.filter(p=>(state.category==="all"||String(p.category).toLowerCase()===state.category)&&[p.name,p.description,p.category].join(" ").toLowerCase().includes(q));
 document.getElementById("count").textContent=`${list.length} ${state.language==="ko"?"개 상품":"items"}`;
 const root=document.getElementById("products");
 if(!list.length){root.innerHTML=`<p class="empty">${state.language==="ko"?"아직 등록된 상품이 없습니다. 상품 검증 후 이곳에 공개됩니다.":"No products published yet. Verified picks will appear here."}</p>`;return}
 root.innerHTML=list.map(p=>`<article class="product"><div class="product-image">${p.imageUrl?`<img src="${escapeHtml(p.imageUrl)}" alt="" style="width:100%;height:100%;object-fit:cover">`:"P."}</div><div class="product-body"><span class="tag">${escapeHtml(p.category||"")}</span><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.description||"")}</p><div class="product-bottom"><span class="price">${escapeHtml(p.price||"")}</span><a href="${escapeHtml(p.affiliateUrl||p.productUrl||"#")}" target="_blank" rel="noopener noreferrer">${state.language==="ko"?"상품 보기 ↗":"View pick ↗"}</a></div></div></article>`).join("");
}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.getElementById("language").addEventListener("click",()=>{state.language=state.language==="en"?"ko":"en";renderText();renderProducts()});
document.getElementById("search").addEventListener("input",e=>{state.query=e.target.value;renderProducts()});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".filter.active")?.classList.remove("active");b.classList.add("active");state.category=b.dataset.category;renderProducts()}));
document.getElementById("year").textContent=new Date().getFullYear();
renderText();
fetch("./products.json").then(r=>{if(!r.ok)throw new Error("products.json not found");return r.json()}).then(data=>{state.products=Array.isArray(data.products)?data.products:[];renderProducts()}).catch(()=>{document.getElementById("products").innerHTML='<p class="empty">Could not load products.json. Please check the repository files.</p>'});
