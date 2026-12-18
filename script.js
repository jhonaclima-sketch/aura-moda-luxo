
var PRODUCTS=[
 {id:1,name:"Vestido Tule Aura",cat:"vestidos",catLabel:"Vestidos · Festa",img:"vestido.webp",price:2890,tag:"Destaque",
  alt:"Modelo com vestido bege esvoaçante de tule",desc:"Tule francês plissado em tom bege champanhe, com saia que flutua a cada passo. A peça-assinatura da coleção Mármore & Ouro."},
 {id:2,name:"Blazer Marfim Sculpt",cat:"alfaiataria",catLabel:"Alfaiataria",img:"blazer-claro.jpg",price:1740,tag:"Novo",
  alt:"Modelo com blazer claro de alfaiataria",desc:"Blazer marfim de caimento escultural, lapela longa e recorte na cintura. Alfaiataria que abraça sem apertar."},
 {id:3,name:"Blazer Noir Oversized",cat:"alfaiataria",catLabel:"Alfaiataria",img:"blazer-preto.jpg",price:1890,tag:"",
  alt:"Modelo com blazer preto oversized",desc:"O preto absoluto em modelagem oversized de ombros marcados. Presença de passarela, conforto de segunda pele."},
 {id:4,name:"Vestido Cetim Dourado",cat:"vestidos",catLabel:"Vestidos · Cetim",img:"cetim-dourado.jpg",price:2340,tag:"Edição limitada",
  alt:"Modelo com vestido de cetim dourado",desc:"Cetim de seda que muda de tom com a luz, do champanhe ao ouro velho. Alças finas e caimento líquido."},
 {id:5,name:"Vestido Cetim Champanhe",cat:"vestidos",catLabel:"Vestidos · Cetim",img:"cetim.jpg",price:2190,tag:"",
  alt:"Modelo com vestido de cetim champanhe",desc:"Slip dress de cetim champanhe com brilho suave e fenda elegante. Minimalismo que dispensa acessórios."},
 {id:6,name:"Terno Pedestal Preto",cat:"alfaiataria",catLabel:"Alfaiataria · Masculino",img:"terno.jpg",price:3120,tag:"Sob medida",
  alt:"Modelo com terno preto elegante ao lado de pedestal branco",desc:"Terno preto de lã fria com corte italiano e acabamento manual. Elegância clássica, presença contemporânea."}
];
var HERO=[1,2,4]; /* vestido bege, blazer claro, cetim dourado */
var FREE_SHIP=1500, SHIP=89;
var money=function(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})};
var byId=function(id){return PRODUCTS.filter(function(p){return p.id===id})[0]};

/* marquee */
(function(){
  var words="Nova coleção Mármore & Ouro ✦ Frete grátis acima de R$ 1.500 ✦ Envio para todo o mundo ✦ Até 12x sem juros ✦ ";
  var html="";for(var i=0;i<4;i++)html+="<span>"+words.replace(/✦/g,"<b>✦</b>")+"</span>";
  document.getElementById('marquee').innerHTML=html;
})();

/* ---------- HERO pedestal ---------- */
var heroIdx=0, heroTimer=null;
var wrap=document.getElementById('pieceWrap'), dotsEl=document.getElementById('dots');
HERO.forEach(function(id,i){
  var p=byId(id), d=document.createElement('div');
  d.className='piece'+(i===0?' on':'');
  d.innerHTML='<img src="'+p.img+'" alt="'+p.alt+'">';
  wrap.appendChild(d);
  var dot=document.createElement('button');
  dot.className='dot'+(i===0?' on':'');dot.setAttribute('aria-label','Ver '+p.name);
  dot.innerHTML='<i></i>';
  dot.onclick=function(){showPiece(i);restartHero()};
  dotsEl.appendChild(dot);
});
function showPiece(i){
  heroIdx=(i+HERO.length)%HERO.length;
  var pieces=wrap.children, dots=dotsEl.children;
  for(var k=0;k<pieces.length;k++){pieces[k].classList.toggle('on',k===heroIdx);dots[k].classList.toggle('on',k===heroIdx)}
  var p=byId(HERO[heroIdx]);
  document.getElementById('pieceName').textContent=p.name;
  document.getElementById('piecePrice').textContent=money(p.price)+' · 12x de '+money(p.price/12);
}
function restartHero(){clearInterval(heroTimer);heroTimer=setInterval(function(){showPiece(heroIdx+1)},5200)}
document.getElementById('nextPiece').onclick=function(){showPiece(heroIdx+1);restartHero()};
document.getElementById('prevPiece').onclick=function(){showPiece(heroIdx-1);restartHero()};
showPiece(0);restartHero();

/* tilt 3D com o mouse / toque */
var stage=document.getElementById('stage');
stage.addEventListener('pointermove',function(e){
  var r=stage.getBoundingClientRect();
  var x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
  wrap.style.transform='translateX(-50%) rotateY('+(x*16)+'deg) rotateX('+(-y*8)+'deg)';
});
stage.addEventListener('pointerleave',function(){wrap.style.transform='translateX(-50%)'});

/* ---------- COLEÇÃO ---------- */
var track=document.getElementById('track'), filter='todos', page=0;
function visible(){return PRODUCTS.filter(function(p){return filter==='todos'||p.cat===filter})}
function renderCards(){
  track.innerHTML=visible().map(function(p){
    return '<article class="card"><button class="ph" data-open="'+p.id+'" aria-label="Ver detalhes de '+p.name+'">'
      +'<img src="'+p.img+'" alt="'+p.alt+'" loading="lazy">'
      +(p.tag?'<span class="tag">'+p.tag+'</span>':'')+'</button>'
      +'<div class="bd"><span class="cat">'+p.catLabel+'</span><h3>'+p.name+'</h3>'
      +'<p class="desc">'+p.desc+'</p>'
      +'<div class="row"><p class="price">'+money(p.price)+'<small>12x de '+money(p.price/12)+' sem juros</small></p>'
      +'<button class="add" data-add="'+p.id+'">Adicionar</button></div></div></article>';
  }).join('');
  page=0;updateCar();
  track.querySelectorAll('[data-add]').forEach(function(b){b.onclick=function(){addToBag(+b.dataset.add,'M')}});
  track.querySelectorAll('[data-open]').forEach(function(b){b.onclick=function(){openModal(+b.dataset.open)}});
}
function pages(){return Math.max(1,Math.ceil(visible().length/3))}
function updateCar(){
  if(window.innerWidth>900){
    var card=track.children[0];
    var w=card?card.getBoundingClientRect().width+22:0;
    track.style.transform='translateX('+(-page*3*w)+'px)';
  }
  document.getElementById('carPos').textContent=(page+1)+' / '+pages();
}
document.getElementById('carNext').onclick=function(){page=(page+1)%pages();updateCar()};
document.getElementById('carPrev').onclick=function(){page=(page-1+pages())%pages();updateCar()};
window.addEventListener('resize',updateCar);
document.getElementById('filters').addEventListener('click',function(e){
  var b=e.target.closest('.chip');if(!b)return;
  document.querySelectorAll('.chip').forEach(function(c){c.classList.remove('on')});
  b.classList.add('on');filter=b.dataset.f;renderCards();
});
renderCards();

/* ---------- MODAL ---------- */
var modal=document.getElementById('modal'), scrim=document.getElementById('scrim');
var mProduct=null,mSize='M';
function openModal(id){
  mProduct=byId(id);mSize='M';
  document.getElementById('mImg').src=mProduct.img;
  document.getElementById('mImg').alt=mProduct.alt;
  document.getElementById('mCat').textContent=mProduct.catLabel;
  document.getElementById('mName').textContent=mProduct.name;
  document.getElementById('mPrice').innerHTML=money(mProduct.price)+'<small>12x de '+money(mProduct.price/12)+' sem juros</small>';
  document.getElementById('mDesc').textContent=mProduct.desc;
  document.getElementById('mSizes').innerHTML=['P','M','G','GG'].map(function(s){
    return '<button class="size'+(s==='M'?' on':'')+'" data-s="'+s+'">'+s+'</button>'}).join('');
  document.querySelectorAll('#mSizes .size').forEach(function(b){
    b.onclick=function(){mSize=b.dataset.s;
      document.querySelectorAll('#mSizes .size').forEach(function(x){x.classList.toggle('on',x===b)})};
  });
  modal.classList.add('on');scrim.classList.add('on');
}
function closeModal(){modal.classList.remove('on');if(!drawer.classList.contains('on'))scrim.classList.remove('on')}
document.getElementById('closeModal').onclick=closeModal;
document.getElementById('mAdd').onclick=function(){addToBag(mProduct.id,mSize);closeModal()};

/* ---------- SACOLA ---------- */
var bag=[]; /* {id,size,qty} */
var drawer=document.getElementById('drawer');
function openBag(){drawer.classList.add('on');scrim.classList.add('on')}
function closeBag(){drawer.classList.remove('on');scrim.classList.remove('on')}
document.getElementById('openBag').onclick=openBag;
document.getElementById('closeBag').onclick=closeBag;
scrim.onclick=function(){closeBag();closeModal()};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeBag();closeModal()}});

var toastTimer=null;
function toast(html){
  var t=document.getElementById('toast');t.innerHTML=html;t.classList.add('on');
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('on')},3200);
}
function addToBag(id,size){
  var found=bag.filter(function(i){return i.id===id&&i.size===size})[0];
  if(found)found.qty++;else bag.push({id:id,size:size,qty:1});
  renderBag();
  toast('<b>'+byId(id).name+'</b> ('+size+') entrou na sua sacola ✦');
}
document.getElementById('heroAdd').onclick=function(){addToBag(HERO[heroIdx],'M')};

function renderBag(){
  var count=bag.reduce(function(s,i){return s+i.qty},0);
  var sub=bag.reduce(function(s,i){return s+byId(i.id).price*i.qty},0);
  document.getElementById('bagCount').textContent=count;
  var items=document.getElementById('items');
  if(!bag.length){
    items.innerHTML='<div class="empty"><span class="serif">Sua sacola está vazia</span>A passarela espera por você.<br>Escolha uma peça da coleção.</div>';
  }else{
    items.innerHTML=bag.map(function(i,idx){
      var p=byId(i.id);
      return '<div class="item"><img src="'+p.img+'" alt="'+p.alt+'"><div><h4>'+p.name+'</h4>'
        +'<p class="meta">Tamanho '+i.size+' · '+money(p.price)+'</p>'
        +'<span class="qty"><button data-dec="'+idx+'" aria-label="Diminuir">−</button><span>'+i.qty+'</span>'
        +'<button data-inc="'+idx+'" aria-label="Aumentar">+</button></span></div>'
        +'<div class="val"><b>'+money(p.price*i.qty)+'</b><br><button class="rm" data-rm="'+idx+'">Remover</button></div></div>';
    }).join('');
    items.querySelectorAll('[data-inc]').forEach(function(b){b.onclick=function(){bag[+b.dataset.inc].qty++;renderBag()}});
    items.querySelectorAll('[data-dec]').forEach(function(b){b.onclick=function(){
      var i=bag[+b.dataset.dec];i.qty--;if(i.qty<1)bag.splice(+b.dataset.dec,1);renderBag()}});
    items.querySelectorAll('[data-rm]').forEach(function(b){b.onclick=function(){bag.splice(+b.dataset.rm,1);renderBag()}});
  }
  var ship=sub===0?0:(sub>=FREE_SHIP?0:SHIP);
  document.getElementById('subTotal').textContent=money(sub);
  document.getElementById('shipVal').textContent=sub===0?'—':(ship===0?'Grátis ✦':money(ship));
  document.getElementById('grandTotal').textContent=money(sub+ship);
  document.getElementById('checkout').disabled=!bag.length;
  var pct=Math.min(100,sub/FREE_SHIP*100);
  document.getElementById('shipMsg').innerHTML=(sub>=FREE_SHIP
    ?'Você ganhou <b>frete grátis</b> e embalagem premium ✦'
    :'Faltam <b>'+money(FREE_SHIP-sub)+'</b> para o frete grátis')
    +'<div class="bar"><i style="width:'+pct+'%"></i></div>';
}
renderBag();

document.getElementById('checkout').onclick=function(){
  var sub=bag.reduce(function(s,i){return s+byId(i.id).price*i.qty},0);
  var ship=sub>=FREE_SHIP?0:SHIP;
  var lines=bag.map(function(i){var p=byId(i.id);
    return '• '+p.name+' (tam. '+i.size+') x'+i.qty+' — '+money(p.price*i.qty)});
  var msg='Olá, AURA! Quero finalizar meu pedido:\n\n'+lines.join('\n')
    +'\n\nSubtotal: '+money(sub)+'\nFrete: '+(ship===0?'Grátis':money(ship))
    +'\nTotal: '+money(sub+ship);
  window.open('https://wa.me/5542999999999?text='+encodeURIComponent(msg),'_blank');
};

/* ---------- reveal + parallax ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.14});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});

var edImg=document.getElementById('edImg');
window.addEventListener('scroll',function(){
  var r=edImg.parentElement.getBoundingClientRect();
  if(r.bottom>0&&r.top<innerHeight){
    var p=(r.top+r.height/2-innerHeight/2)/innerHeight;
    edImg.style.transform='translateY('+(p*-46)+'px)';
  }
},{passive:true});
