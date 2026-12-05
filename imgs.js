(function(){
var n=4,i;for(i=1;i<=n;i++)document.write('<script src="imgs-'+i+'.js"><\/script>');
function fix(el){if(el.tagName==="IMG"){var s=el.getAttribute("src");if(s&&window.__IMG&&window.__IMG[s])el.setAttribute("src",window.__IMG[s]);}
else if(el.tagName==="LINK"&&el.rel==="icon"){var h=el.getAttribute("href");if(window.__IMG&&window.__IMG[h])el.setAttribute("href",window.__IMG[h]);}}
function all(r){if(r.nodeType!==1)return;fix(r);var l=r.querySelectorAll?r.querySelectorAll("img,link[rel=icon]"):[];for(var k=0;k<l.length;k++)fix(l[k]);}
window.__imgFix=function(){all(document.documentElement)};
new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==="attributes")fix(m.target);else m.addedNodes.forEach(all)})}).observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:["src"]});
document.addEventListener("DOMContentLoaded",window.__imgFix);window.addEventListener("load",window.__imgFix);
})();
