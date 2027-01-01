/* Plays the timelines of my old Flash files, redrawn as SVG. No plug-in, no flashbacks. */
function swf(el,sprites,main,fps,links){
var NS="http://www.w3.org/2000/svg";sprites[0]=main;
function clip(id,g){this.f=sprites[id];this.g=g;this.n=-1;this.d={}}
clip.prototype.tick=function(){var k,o,i,t,c=this;
 if(this.f.length>1||this.n<0){this.n=(this.n+1)%this.f.length;
  if(!this.n)for(k in this.d)if(!this.f[0].some(function(t){return t[0]==k}))this.drop(k);
  for(i=0;i<this.f[this.n].length;i++){t=this.f[this.n][i];o=this.d[t[0]];
   if(t[1]<0){this.drop(t[0]);continue}
   if(t[1]&&(!o||o.id!=t[1])){var m=o&&o.m;if(o)this.drop(t[0]);o=this.d[t[0]]=this.make(t[1],t[0]);if(!t[2]&&m)t=[t[0],t[1],m]}
   if(o&&t[2]){o.m=t[2];o.g.setAttribute("transform","matrix("+t[2]+")")}}}
 for(k in this.d)if(this.d[k].c)this.d[k].c.tick()};
clip.prototype.drop=function(k){if(this.d[k]){this.g.removeChild(this.d[k].g);delete this.d[k]}};
clip.prototype.make=function(id,depth){var g=document.createElementNS(NS,links[id]?"a":"g"),n=null,k,o={id:id,g:g};
 if(links[id])g.setAttribute("href",links[id]);
 if(sprites[id])o.c=new clip(id,g);else{var u=document.createElementNS(NS,"use");u.setAttribute("href","#c"+id);g.appendChild(u)}
 for(k in this.d)if(+k>depth&&(!n||+k<n))n=+k;this.g.insertBefore(g,n?this.d[n].g:null);return o};
var root=new clip(0,el),last=0,step=1000/fps;root.tick();el.swfFrame=0;
if(/[?&]still/.test(location.search)){el.swfTick=function(){root.tick();el.swfFrame++};return}
requestAnimationFrame(function go(t){if(!last||t-last>1000)last=t;while(t-last>=step){root.tick();el.swfFrame++;last+=step}requestAnimationFrame(go)})}
