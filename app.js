const products = [
  {id:"sample-01",category:"tech",en:"Compact Tech Essentials",ko:"컴팩트 테크 아이템",desc:"A sample product card. Approved product data will replace this placeholder.",price:"—",url:"#"},
  {id:"sample-02",category:"home",en:"Thoughtful Home Finds",ko:"실용적인 생활 아이템",desc:"A sample product card. Product details will be checked before publication.",price:"—",url:"#"},
  {id:"sample-03",category:"everyday",en:"Everyday Problem Solvers",ko:"일상을 편하게 하는 제품",desc:"A sample product card. Affiliate destinations will be added after approval.",price:"—",url:"#"}
];
const copy = {
 en:{trending:"Trending",categories:"Categories",about:"About",disclosure:"Disclosure",eyebrow:"THE SMARTER WAY TO DISCOVER",heroTitle:'Find your next<br><em>great discovery.</em>',heroDesc:"A considered selection of useful, interesting, and value-packed products from around the world.",explore:"Explore the picks",editors:"THE EDITOR'S LIST",trendingTitle:"Trending discoveries",demoNote:"Sample layout · products will appear here",all:"All",tech:"Tech",home:"Home",everyday:"Everyday",ourApproach:"OUR APPROACH",featureTitle:'Less noise.<br><em>More useful finds.</em>',featureDesc:"We organize interesting products, compare the details that matter, and help you decide what deserves a closer look.",aboutLabel:"ABOUT PICKATLAS",aboutTitle:"A global map of<br>things worth finding.",aboutDesc:"PICKATLAS is an independent product discovery project. Our goal is to make exploring products simpler through clear information and thoughtful comparisons.",disclosureTitle:"Affiliate disclosure",disclosureText:"Some links may be affiliate links. If you buy through them, PICKATLAS may earn a commission at no extra cost to you. Affiliate relationships do not determine our evaluations."},
 ko:{trending:"인기 상품",categories:"카테고리",about:"소개",disclosure:"제휴 고지",eyebrow:"더 똑똑한 상품 발견",heroTitle:'다음번에 만날<br><em>좋은 제품을 찾아보세요.</em>',heroDesc:"전 세계의 유용하고 흥미로운 가성비 제품을 엄선해 소개합니다.",explore:"추천 상품 둘러보기",editors:"에디터의 선택",trendingTitle:"주목할 만한 발견",demoNote:"샘플 화면 · 상품은 추후 등록됩니다",all:"전체",tech:"테크",home:"생활",everyday:"일상",ourApproach:"PICKATLAS의 방식",featureTitle:'불필요한 정보는 줄이고.<br><em>쓸모 있는 발견은 더 많이.</em>',featureDesc:"흥미로운 상품을 정리하고 중요한 정보를 비교해 구매 판단에 도움이 되는 정보를 제공합니다.",aboutLabel:"PICKATLAS 소개",aboutTitle:"발견할 가치가 있는<br>제품을 찾는 지도.",aboutDesc:"PICKATLAS는 독립적인 상품 큐레이션 프로젝트입니다. 명확한 정보와 세심한 비교를 통해 상품 탐색을 더 쉽게 만드는 것이 목표입니다.",disclosureTitle:"제휴 링크 안내",disclosureText:"일부 링크는 제휴 링크일 수 있습니다. 해당 링크를 통해 구매하면 추가 비용 없이 PICKATLAS가 수수료를 받을 수 있습니다. 제휴 관계는 상품 평가에 영향을 주지 않습니다."}
};
let lang="en", category="all";
const grid=document.querySelector("#productGrid"), search=document.querySelector("#search");
function render(){
 const q=search.value.toLowerCase();
 const shown=products.filter(p=>(category==="all"||p.category===category)&&(`${p.en} ${p.ko} ${p.desc}`).toLowerCase().includes(q));
 grid.innerHTML=shown.map(p=>`<article class="product-card"><div class="product-visual">P.</div><div class="product-info"><span class="product-category">${p.category}</span><h3>${lang==="en"?p.en:p.ko}</h3><p>${p.desc}</p><div class="product-bottom"><span>${p.price}</span><a href="${p.url}" rel="nofollow sponsored">${lang==="en"?"View pick":"상품 보기"} ↗</a></div></div></article>`).join("");
 document.querySelector("#emptyState").classList.toggle("hidden",shown.length>0);
}
function setLang(next){
 lang=next;document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(copy[lang][key])el.innerHTML=copy[lang][key]});
 document.querySelector("#langToggle").textContent=lang==="en"?"한국어":"English";
 search.placeholder=lang==="en"?"Search products...":"상품 검색...";
 render();
}
document.querySelector("#langToggle").addEventListener("click",()=>setLang(lang==="en"?"ko":"en"));
document.querySelector("#filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()});
search.addEventListener("input",render);
document.querySelector("#year").textContent=new Date().getFullYear();
setLang("en");
