import{a as f,S as d,i as n}from"./assets/vendor-DL13nhFM.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const s of t.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function o(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(e){if(e.ep)return;e.ep=!0;const t=o(e);fetch(e.href,t)}})();const y="51816221-83730e1f7ca70b5540230754c",p="https://pixabay.com/api/";async function g(i){const r={key:y,q:i,image_type:"photo",orientation:"horizontal",safesearch:!0};return(await f.get(p,{params:r})).data.hits}const l=document.querySelector(".gallery"),c=document.getElementById("global-loader"),h=new d(".gallery a",{captions:!0,captionsData:"alt",captionDelay:250});function b(i){const r=i.map(({webformatURL:o,largeImageURL:a,tags:e,likes:t,views:s,comments:u,downloads:m})=>`
<li class="gallery__item">
  <a class="gallery__link" href="${a}">
    <img class="gallery__image" src="${o}" alt="${e}" loading="lazy" />
  </a>
  <ul class="info">
    <li><b>Likes</b> ${t}</li>
    <li><b>Views</b> ${s}</li>
    <li><b>Comments</b> ${u}</li>
    <li><b>Downloads</b> ${m}</li>
  </ul>
</li>`).join("");l.insertAdjacentHTML("beforeend",r),h.refresh()}function L(){l.innerHTML=""}function w(){c.classList.add("is-active")}function _(){c.classList.remove("is-active")}const v=document.querySelector(".form");v.addEventListener("submit",async i=>{i.preventDefault();const r=i.currentTarget.elements["search-text"].value.trim();if(!r){n.info({message:"Search field is empty. Please type a keyword.",position:"topRight",timeout:3e3});return}L(),w();try{const o=await g(r);if(!o.length){n.warning({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight",timeout:4e3});return}b(o)}catch(o){n.error({message:"Network error. Please try later.",position:"topRight",timeout:4e3}),console.error(o)}finally{_()}});
//# sourceMappingURL=index.js.map
