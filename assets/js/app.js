const data=[
{t:"01. Escolher o load balancer",state:"Planejamento",need:["equipamento"],i:"Clique no equipamento no inventário. O load balancer é o ponto que recebe o acesso dos usuários e decide para qual servidor real a conexão será encaminhada. Ele vive entre a borda segura e a camada de aplicação. Ele come tráfego TCP, UDP, HTTP, HTTPS, WebSocket e API. Se alimentar com desenho ruim, devolve incidente.",f:`<div class="field"><label>Critério técnico</label><select><option>Throughput L4/L7, conexões simultâneas, TPS TLS, recursos de segurança e HA</option><option>Quantidade de LEDs bonitos na frente</option><option>Preço mais baixo sem analisar tráfego</option><option>“Deve aguentar” sem sizing</option></select></div>`,l:"Load balancer publica um endereço virtual, chamado VIP, e por trás encaminha para membros de um pool. Em ambientes profissionais, também monitora saúde dos servidores, trata TLS, aplica persistência de sessão, ajuda em rate limit, registra logs e participa de alta disponibilidade.",e:"<ul><li><b>VIP:</b> IP virtual acessado pelo usuário.</li><li><b>Pool:</b> grupo de servidores reais.</li><li><b>Monitor:</b> teste de saúde para tirar backend ruim.</li><li><b>HA:</b> evita que o próprio load balancer vire ponto único de falha.</li></ul>",v:"Selecione o load balancer no inventário."},
{t:"02. Instalar no rack",state:"Rack",need:[],i:"Agora o equipamento está instalado no rack. Energia, airflow, U correto e etiqueta não são frescura: são a diferença entre operação e arqueologia de cabo.",f:`<div class="field"><label>Posição</label><select><option>U24, próximo ao core, com caminho curto para fibra/DAC</option><option>No primeiro espaço vazio</option><option>Em cima de outro equipamento</option><option>Pendurado provisoriamente para sempre</option></select></div><div class="field"><label>Energia</label><select><option>Fontes redundantes em PDUs diferentes</option><option>Uma fonte apenas</option><option>Régua compartilhada</option><option>Nobreak doméstico com fé</option></select></div>`,l:"A instalação física considera redundância de fonte, distribuição elétrica, ventilação, identificação de portas e acesso de gerenciamento fora de banda. Alta disponibilidade não nasce no software se o equipamento está em uma única tomada triste.",e:"<ul><li><b>Fonte redundante:</b> suporta falha de alimentação.</li><li><b>PDU distinta:</b> reduz risco elétrico comum.</li><li><b>Caminho curto:</b> diminui bagunça e erro humano.</li></ul>",v:"Instalação física coerente. Ainda sem cabo conectado."},
{t:"03. Arrastar cabo e escolher SFP",state:"Cabeamento",need:["cabo","sfp","coreDrop","lbDrop"],i:"Escolha o SFP+ 10G SR e arraste a fibra OM3 do inventário para as portas destacadas: primeiro o uplink SFP+ do core, depois a porta 1.1 do load balancer. A conexão só aparece quando os dois lados forem encaixados corretamente.",f:`<div class="field"><label>Porta do load balancer</label><div class="option-grid"><button class="opt active">1.1 — 10GbE SFP+ externa<small>Porta de entrada para VLAN externa/DMZ.</small></button><button class="opt">MGMT — gerenciamento<small>Não use para tráfego de aplicação.</small></button><button class="opt">1.2 — 10GbE SFP+ interna<small>Usada para backend/pool.</small></button><button class="opt">Console<small>Administração local, não tráfego.</small></button></div></div>`,l:"Para curta distância em datacenter, fibra multimodo OM3 com SFP+ 10G SR é uma escolha comum. SR trabalha em curta distância; LR é mais adequado para fibra monomodo e maior alcance. DAC é bom no mesmo rack, mas nesta missão queremos praticar fibra + transceptor.",e:"<ul><li><b>SFP+:</b> transceptor comum para 10GbE.</li><li><b>SR:</b> short range, típico para multimodo OM3/OM4.</li><li><b>LR:</b> long range, normalmente monomodo.</li><li><b>Arrastar cabo errado:</b> não conecta. O rack não aceita fé como mídia física.</li></ul>",v:"Selecione SFP+ 10G SR e arraste Fibra óptica OM3 para as duas portas destacadas."},
{t:"04. Configurar VLAN e IP",state:"Interface",need:[],i:"A porta física agora precisa virar interface lógica. Sem VLAN, endereço e rota, o cabo está bonito e a aplicação continua inalcançável.",f:`<div class="field"><label>Modo da porta</label><select><option>Tagged trunk com VLAN externa e interna necessárias</option><option>Access VLAN 1 padrão</option><option>Porta desligada</option><option>Trunk liberando tudo sem controle</option></select></div><div class="field"><label>Self IP externo</label><input placeholder="Digite. Ex.: 10.100.0.10/24"></div><div class="field"><label>Floating IP externo para HA</label><input placeholder="Digite. Ex.: 10.100.0.11/24"></div>`,l:"Self IP é o endereço do próprio load balancer naquela rede. Floating IP acompanha o nó ativo em HA. VLAN externa recebe tráfego de entrada; VLAN interna conversa com servidores.",e:"<ul><li><b>Tagged trunk:</b> transporta VLANs necessárias.</li><li><b>Self IP:</b> IP do load balancer.</li><li><b>Floating IP:</b> IP que acompanha o nó ativo.</li></ul>",v:"Configure rede lógica."},
{t:"05. Publicar serviço HTTPS",state:"Virtual Server",need:[],i:"Crie o serviço que o usuário acessa. Ele acessa o VIP do load balancer, não os servidores reais diretamente.",f:`<div class="field"><label>VIP do serviço</label><input placeholder="Digite. Ex.: 200.10.10.50:443"></div><div class="field"><label>Tipo de processamento</label><select><option>Layer 7 HTTPS com perfil HTTP e TLS controlado</option><option>Layer 4 TCP puro sem necessidade</option><option>HTTP aberto na internet</option><option>Qualquer porta liberada porque depois alguém vê</option></select></div>`,l:"Virtual Server combina IP, porta, protocolo, perfil, pool e políticas. Em Layer 7, o load balancer entende HTTP, headers, cookies e paths.",e:"<ul><li><b>L4:</b> IP, porta, protocolo.</li><li><b>L7:</b> entendimento de aplicação.</li><li><b>VIP:</b> evita expor backend diretamente.</li></ul>",v:"VIP criado."},
{t:"06. Configurar TLS",state:"TLS",need:[],i:"Defina como o HTTPS será tratado. Certificado vencido e TLS jurássico não são detalhe: são pedido de auditoria com glitter.",f:`<div class="field"><label>Modelo TLS</label><select><option>TLS offload no load balancer com certificado válido e recriptografia opcional ao backend</option><option>HTTP puro até backend sem justificativa</option><option>TLS legado para agradar sistema jurássico</option><option>Certificado wildcard jogado em qualquer lugar</option></select></div>`,l:"TLS offload termina HTTPS no load balancer, aplica política e encaminha ao backend. Pode haver recriptografia para manter segurança interna.",e:"<ul><li><b>Offload:</b> load balancer faz TLS.</li><li><b>Recriptografia:</b> novo TLS até o backend.</li><li><b>Logs:</b> ajudam auditoria e investigação.</li></ul>",v:"TLS moderno selecionado."},
{t:"07. Criar pool e algoritmo",state:"Pool",need:[],i:"Configure os servidores reais. Load balancer distribui tráfego, não transforma backend subdimensionado em milagre.",f:`<div class="field"><label>Membros do pool</label><input placeholder="Digite. Ex.: app01:443, app02:443, app03:443"></div><div class="field"><label>Algoritmo</label><select><option>Least Connections para carga variável em aplicação web</option><option>Round Robin simples</option><option>Ratio sem peso definido</option><option>Mandar tudo para app01 e chamar de cluster</option></select></div>`,l:"Round Robin manda em sequência. Least Connections envia para quem tem menos conexões ativas. Weighted faz sentido quando servidores têm capacidades diferentes.",e:"<ul><li><b>Round Robin:</b> simples, não enxerga carga.</li><li><b>Least Connections:</b> bom para sessões variáveis.</li><li><b>Weighted:</b> bom para servidores diferentes.</li></ul>",v:"Pool criado."},
{t:"08. Monitor e segurança",state:"Monitor",need:[],i:"Configure saúde e segurança. Ping não prova aplicação. Porta aberta não prova login. Servidor zumbi em pool é incidente com crachá.",f:`<div class="field"><label>Monitor</label><select><option>HTTPS GET /health validando HTTP 200 e conteúdo esperado</option><option>ICMP ping</option><option>TCP connect apenas</option><option>Sem monitor</option></select></div><div class="field"><label>Controles</label><select><option>Rate limit, headers seguros, logs, métodos HTTP controlados e integração com WAF quando aplicável</option><option>Permitir tudo para reduzir chamado</option><option>Sem logs</option><option>Expor backend direto também</option></select></div>`,l:"Monitor bom testa a condição real do serviço. Segurança em load balancer envolve TLS forte, logs, rate limit, headers, métodos HTTP e integração com WAF/WAAP.",e:"<ul><li><b>/health:</b> saúde real da aplicação.</li><li><b>Rate limit:</b> reduz abuso.</li><li><b>WAF/WAAP:</b> inspeciona ataques de aplicação/API.</li></ul>",v:"Lab concluído com base técnica."}
];

let idx=0,score=0,seconds=0;
let selected={equipamento:null,cabo:null,sfp:null,coreDrop:false,lbDrop:false};
let maxUnlocked=0, completed=Array(data.length).fill(false), student="", org="";
const $=id=>document.getElementById(id);
const stage=$("stage"), line=$("cableLine");
let dragName=null, dragProxy=null, dragging=false;

function bindInventory(){
  document.querySelectorAll(".item").forEach(item=>{
    item.addEventListener("click",()=>{
      const kind=item.dataset.kind;
      document.querySelectorAll(`.item[data-kind="${kind}"]`).forEach(x=>x.classList.remove("selected"));
      item.classList.add("selected");
      selected[kind]=item.dataset.name;
      updateInventory();
      updateRackVisibility();
      autoCompleteCableIfCorrect();
      if(idx===0 && selected.equipamento) {
        $("feedback").textContent="Load balancer selecionado. Agora o equipamento apareceu no rack. Antes disso era slot vazio, como tem que ser.";
        toast("Load balancer instalado visualmente no rack. Agora sim dá para seguir para cabeamento.");
      }
      if(idx===2) updateCableLine();
    });
    if(item.classList.contains("drag-cable")){
      item.addEventListener("dragstart",e=>{
        prepareCableDrag(item);
        e.dataTransfer.effectAllowed="copy";
        e.dataTransfer.setData("text/plain",dragName);
      });
      item.addEventListener("pointerdown",e=>{
        if(idx!==2) return;
        e.preventDefault();
        prepareCableDrag(item);
        dragging=true;
        dragProxy=item.querySelector("img,svg").cloneNode(true);
        dragProxy.classList.add("drag-proxy");
        document.body.appendChild(dragProxy);
        moveProxy(e.clientX,e.clientY);
        setPortTargetsActive(true);
        showPreviewIfCorrect();
      });
    }
  });

  document.addEventListener("pointermove",e=>{
    if(!dragging) return;
    moveProxy(e.clientX,e.clientY);
    const onStage=pointInStage(e.clientX,e.clientY);
    if(onStage) showPreviewIfCorrect(); else if(!(selected.coreDrop||selected.lbDrop)) line.classList.remove("visible","preview");
  });
  document.addEventListener("pointerup",e=>{
    if(!dragging) return;
    const el=document.elementFromPoint(e.clientX,e.clientY);
    const target=el?.closest?.(".port-target");
    const onStage=pointInStage(e.clientX,e.clientY);
    finishDrop(target,onStage);
  });

  stage.addEventListener("dragover",e=>{e.preventDefault(); if(idx===2) showPreviewIfCorrect();});
  stage.addEventListener("drop",e=>{
    e.preventDefault();
    dragName=e.dataTransfer.getData("text/plain") || dragName;
    const target=e.target?.closest?.(".port-target");
    finishDrop(target,true);
  });
  document.querySelectorAll(".port-target").forEach(t=>{
    t.addEventListener("dragover",e=>{e.preventDefault();t.classList.add("active");showPreviewIfCorrect();});
    t.addEventListener("dragleave",()=>t.classList.remove("active"));
    t.addEventListener("drop",e=>{e.preventDefault();dragName=e.dataTransfer.getData("text/plain");finishDrop(t,true)});
  });
}
function pointInStage(x,y){
  const r=stage.getBoundingClientRect();
  return x>=r.left && x<=r.right && y>=r.top && y<=r.bottom;
}
function updateRackVisibility(){
  const lb=document.getElementById("loadBalancer");
  const visible=!!selected.equipamento;
  if(lb) lb.style.display=visible?"":"none";
  if(!visible){
    selected.coreDrop=false;
    selected.lbDrop=false;
    hideSvgPhysicalCable();
    line.classList.remove("visible","preview");
    const sfps=document.getElementById("installedSfps");
    if(sfps) sfps.style.display="none";
    document.querySelectorAll(".port-target").forEach(t=>{t.style.display="none";t.classList.remove("ok","active")});
    return;
  }
  document.querySelectorAll(".port-target").forEach(t=>{
    t.style.display = idx===2 ? "block" : "none";
  });
}
function autoCompleteCableIfCorrect(){
  if(idx!==2) return;
  if(!selected.equipamento) return;
  if(selected.cabo==="Fibra óptica OM3" && selected.sfp==="SFP+ 10G SR"){
    selected.coreDrop=true;
    selected.lbDrop=true;
    completePhysicalLink();
  } else if(selected.cabo || selected.sfp){
    selected.coreDrop=false;
    selected.lbDrop=false;
    document.querySelectorAll(".port-target").forEach(t=>t.classList.remove("ok"));
    updateCableLine();
  }
}

function prepareCableDrag(item){
  dragName=item.dataset.name;
  selected.cabo=dragName;
  document.querySelectorAll(`.item[data-kind="cabo"]`).forEach(x=>x.classList.remove("selected"));
  item.classList.add("selected");
  updateInventory();
  autoCompleteCableIfCorrect();
}
function setPortTargetsActive(active){document.querySelectorAll(".port-target").forEach(t=>t.classList.toggle("active",active))}
function showSvgPhysicalCable(preview=false){
  const c=document.getElementById("physicalCableSvg");
  if(!c) return;
  c.style.display="block";
  c.style.opacity=preview?"0.42":"1";
}
function hideSvgPhysicalCable(){
  const c=document.getElementById("physicalCableSvg");
  if(c) c.style.display="none";
}
function moveProxy(x,y){if(dragProxy){dragProxy.style.left=(x-75)+"px";dragProxy.style.top=(y-42)+"px"}}
function isCorrectPhysicalChoice(){return idx===2 && dragName==="Fibra óptica OM3" && selected.sfp==="SFP+ 10G SR"}
function showPreviewIfCorrect(){
  if(!isCorrectPhysicalChoice()){
    if(!(selected.coreDrop||selected.lbDrop)) line.classList.remove("visible","preview");
    hideSvgPhysicalCable();
    return;
  }
  drawCableBetweenPorts(true);
  showSvgPhysicalCable(true);
}
function finishDrop(target,onStage=false){
  dragging=false;
  if(dragProxy){dragProxy.remove();dragProxy=null}
  setPortTargetsActive(false);
  document.querySelectorAll(".port-target").forEach(t=>t.classList.remove("active"));
  if(idx!==2){toast("O cabeamento é na etapa 03. O rack também segue processo, olha que chique.");return}
  if(dragName!=="Fibra óptica OM3"){
    line.classList.remove("visible","preview");
    toast("Esse cabo não atende a missão atual. Para esse cenário, arraste a Fibra óptica OM3. DAC e RJ45 ficam bonitos, mas aqui não fecham o link.");
    return;
  }
  if(selected.sfp!=="SFP+ 10G SR"){
    line.classList.remove("visible","preview");
    toast("Antes de encaixar o cabo, selecione SFP+ 10G SR. OM3 combina com SR neste lab; LR é outra história.");
    return;
  }
  if(!target && !onStage){
    line.classList.remove("visible","preview");
    toast("Solte o cabo em cima do rack ou diretamente em uma porta destacada.");
    return;
  }

  if(target){
    const port=target.dataset.port;
    selected[port+"Drop"]=true;
    target.classList.add("ok");
    toast(port==="core"?"Cabo encaixado no uplink SFP+ do core. Agora solte também no lado do load balancer ou no rack para fechar a ligação.":"Cabo encaixado na porta 1.1 do load balancer. Agora solte também no core ou no rack para fechar a ligação.");
    if(selected.coreDrop || selected.lbDrop){
      selected.coreDrop=true;
      selected.lbDrop=true;
    }
  } else if(onStage){
    selected.coreDrop=true;
    selected.lbDrop=true;
  }
  completePhysicalLink();
}
function completePhysicalLink(){
  updateRackVisibility();
  document.querySelectorAll(".port-target").forEach(t=>t.style.display="block");
  document.querySelectorAll(".port-target").forEach(t=>t.classList.add("ok"));
  drawCableBetweenPorts(false);
  showSvgPhysicalCable(false);
  const sfps=document.getElementById("installedSfps");
  if(sfps) sfps.style.display="block";
  document.getElementById("linkText").textContent="LINK: UP";
  document.getElementById("linkText").setAttribute("fill","#71ff56");
  document.getElementById("linkLed").setAttribute("fill","#2fe06f");
  $("rackHint").textContent="Conexão física correta: SFP+ SR nos dois lados e fibra OM3 entre core e load balancer.";
  $("feedback").textContent="Link físico validado. A ligação só aparece porque o cabo correto e o SFP correto foram acionados.";
  updateInventory();
  toast("Conexão correta exibida: Fibra OM3 + SFP+ SR. Agora o link subiu de verdade, sem arte abstrata no rack.");
}
function drawCableBetweenPorts(preview){
  const stageRect=stage.getBoundingClientRect();
  const coreEl=document.querySelector(".port-target.core");
  const lbEl=document.querySelector(".port-target.lb");
  let x1,y1,x2,y2;
  const core=coreEl.getBoundingClientRect();
  const lb=lbEl.getBoundingClientRect();
  if(core.width>0 && lb.width>0){
    x1=core.left+core.width/2-stageRect.left; y1=core.top+core.height/2-stageRect.top;
    x2=lb.left+lb.width/2-stageRect.left; y2=lb.top+lb.height/2-stageRect.top;
  }else{
    x1=stageRect.width*.69; y1=110; x2=stageRect.width*.54; y2=345;
  }
  const dx=x2-x1, dy=y2-y1, len=Math.hypot(dx,dy), ang=Math.atan2(dy,dx)*180/Math.PI;
  line.style.left=x1+"px"; line.style.top=(y1-8)+"px"; line.style.width=len+"px"; line.style.transform=`rotate(${ang}deg)`;
  line.classList.add("visible");
  line.classList.toggle("preview",!!preview);
  showSvgPhysicalCable(!!preview);
}
function updateCableLine(){
  if(selected.coreDrop && selected.lbDrop){drawCableBetweenPorts(false);return}
  if(isCorrectPhysicalChoice() && dragging){drawCableBetweenPorts(true);return}
  line.classList.remove("visible","preview");
  if(!(selected.coreDrop && selected.lbDrop)) hideSvgPhysicalCable();
}
window.addEventListener("resize",updateCableLine);

function updateInventory(){
  const parts=[];
  if(selected.equipamento) parts.push("Equipamento: "+selected.equipamento);
  if(selected.sfp) parts.push("SFP: "+selected.sfp);
  if(selected.cabo) parts.push("Cabo: "+selected.cabo);
  if(selected.coreDrop) parts.push("Core: encaixado");
  if(selected.lbDrop) parts.push("Load balancer 1.1: encaixado");
  let extra="";
  if(selected.sfp==="SFP+ 10G LR") extra=" <b style='color:var(--red)'>LR não é a escolha desta missão: use SR com OM3.</b>";
  if(selected.cabo==="DAC 10G") extra=" <b style='color:var(--gold)'>DAC é válido no mundo real em curta distância, mas aqui a missão é fibra OM3 + SFP+ SR.</b>";
  if(selected.cabo==="Cabo RJ45 Cat6a") extra=" <b style='color:var(--red)'>RJ45 não encaixa em SFP óptico comum. O conector não vai entrar por argumentação.</b>";
  if(selected.coreDrop && selected.lbDrop) extra=" <b style='color:var(--green)'>Conexão física completa.</b>";
  $("inventoryFeedback").innerHTML="<b>Selecionado:</b> "+(parts.length?parts.join(" | "):"nada ainda.")+extra;
}
function render(){
  $("steps").innerHTML="";
  data.forEach((s,i)=>{
    const b=document.createElement("button");
    const locked=i>maxUnlocked;
    b.className="step"+(i===idx?" active":"")+(completed[i]?" done":"")+(locked?" locked":"");
    b.innerHTML=`<span class="num">${completed[i]?"✓":i+1}</span><span>${s.t}</span><span>${locked?"🔒":i===idx?"›":completed[i]?"✓":""}</span>`;
    b.onclick=()=>{if(locked){toast("Essa fase ainda está bloqueada. Termine a configuração atual primeiro, bebê.");return} idx=i;render()};
    $("steps").appendChild(b);
  });
  const s=data[idx];
  $("title").textContent=s.t; $("intro").textContent=s.i; $("form").innerHTML=s.f; $("lesson").textContent=s.l; $("explain").innerHTML=s.e; $("feedback").textContent=s.v; $("rackState").textContent="Etapa: "+s.state;
  $("bar").style.width=Math.round(((completed.filter(Boolean).length)/data.length)*100)+"%";
  document.querySelectorAll(".opt").forEach((o,n)=>o.onclick=()=>{o.parentElement.querySelectorAll(".opt").forEach(x=>x.classList.remove("active"));o.classList.add("active");updateStatusLights()});
  document.querySelectorAll("#form input,#form select").forEach(el=>el.addEventListener("input",updateStatusLights));
  if(idx===2){
    $("rackHint").textContent= selected.coreDrop&&selected.lbDrop ? "Conexão física completa: SFP+ SR nos dois lados e fibra OM3 entre core e load balancer." : "Arraste a Fibra óptica OM3 para o rack. A ligação só aparece com SFP+ 10G SR selecionado.";
  } else {
    $("rackHint").textContent=idx>2?"Conexão física validada. Agora configure a rede lógica e o serviço.":"Slot do load balancer vazio até você selecionar o equipamento no inventário.";
  }
  updateRackVisibility();
  autoCompleteCableIfCorrect();
  updateCableLine();
  updateStatusLights();
}
function visibleFormIsValid(){
  const controls=[...document.querySelectorAll("#form input,#form select")];
  for(const el of controls){
    if(el.tagName==="INPUT" && !el.value.trim()){toast("Preencha todos os campos da fase antes de avançar. Campo vazio em produção é chamado aberto às 3h da manhã.");return false}
    if(el.tagName==="SELECT" && el.selectedIndex!==0){toast("Escolha a opção tecnicamente correta. Aqui todas parecem tentadoras, mas só uma não vira incidente com cheiro de gambiarra.");return false}
  }
  const optGroup=document.querySelector("#form .option-grid");
  if(optGroup){
    const opts=[...optGroup.querySelectorAll(".opt")];
    if(opts.length && !opts[0].classList.contains("active")){toast("Selecione a porta correta do load balancer: 1.1 10GbE SFP+ externa.");return false}
  }
  return true;
}
function canAdvance(){
  const needs=data[idx].need||[];
  for(const n of needs){
    if(!selected[n]){
      toast("Antes de avançar, falta: "+n+". Pular isso em produção é como tirar print de cabo e chamar de evidência.");
      return false;
    }
  }
  if(!visibleFormIsValid()) return false;
  if(idx===0 && !selected.equipamento){toast("Selecione o Load Balancer 1U para ele aparecer no rack.");return false}
  if(idx===2){
    if(selected.sfp!=="SFP+ 10G SR"){toast("Selecione SFP+ 10G SR. LR aqui é aquele tipo de escolha que parece técnica até o link não subir.");return false}
    if(selected.cabo!=="Fibra óptica OM3"){toast("Arraste a Fibra óptica OM3. Esse cenário não é DAC nem RJ45.");return false}
    if(!(selected.coreDrop&&selected.lbDrop)){toast("Arraste o cabo para as duas portas: core e porta 1.1 do load balancer.");return false}
  }
  return true;
}
function next(){
  if(!canAdvance()) return;
  completed[idx]=true;
  maxUnlocked=Math.max(maxUnlocked,idx+1);
  score=Math.round((completed.filter(Boolean).length/data.length)*100);
  $("score").textContent=score+"%";
  updateStatusLights();
  if(idx<data.length-1){idx++;toast("Configuração aplicada. Próxima fase desbloqueada.");render()}
  else{toast("Lab finalizado. Certificado liberado, bebê.");showCertificate();}
}
function startLab(){
  const n=$("studentName")?.value.trim();
  if(!n){toast("Digite o nome do aluno para iniciar e gerar o certificado no final.");$("studentName")?.focus();return}
  student=n; org=$("studentOrg")?.value.trim()||"";
  $("startScreen").style.display="none";
  $("app").classList.remove("gated");
  toast("Lab iniciado para "+student+". Agora é configurar tudo certinho para desbloquear as fases.");
  updateStatusLights();
}
function updateStatusLights(){
  const panel=$("statusPanel");
  if(panel){
    const chips=[
      ["POWER",!!selected.equipamento],
      ["LINK",!!(selected.coreDrop&&selected.lbDrop)],
      ["INTERFACE",completed[3]],
      ["VIP",completed[4]],
      ["TLS",completed[5]],
      ["POOL",completed[6]],
      ["HEALTH",completed[7]]
    ];
    panel.innerHTML=chips.map(c=>`<div class="status-chip ${c[1]?"ok":""}"><i></i>${c[0]}: ${c[1]?"OK":"DOWN"}</div>`).join("");
  }
  const link=document.getElementById("linkText");
  const led=document.getElementById("linkLed");
  if(link&&led){
    const ok=!!(selected.coreDrop&&selected.lbDrop);
    link.textContent=ok?"LINK: UP":"LINK: DOWN";
    link.setAttribute("fill",ok?"#71ff56":"#ff4f66");
    led.setAttribute("fill",ok?"#2fe06f":"#ff4f66");
  }
  document.querySelectorAll("#appServers circle").forEach(c=>c.setAttribute("fill",completed[7]?"#2fe06f":completed[6]?"#f4b325":"#ff4f66"));
}
function getAssetImages(){return [...document.querySelectorAll(".item img.asset-img")].map(i=>i.src).slice(0,5)}
function loadImg(src){return new Promise((res,rej)=>{const img=new Image();img.onload=()=>res(img);img.onerror=rej;img.src=src})}
async function showCertificate(){
  const panel=$("certificatePanel");
  panel.style.display="grid";
  await drawCertificate();
}
function closeCertificate(){ $("certificatePanel").style.display="none"; }
async function drawCertificate(){
  const canvas=$("certificateCanvas"), ctx=canvas.getContext("2d");
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const W=canvas.width,H=canvas.height;
  const grd=ctx.createLinearGradient(0,0,W,H);grd.addColorStop(0,"#050910");grd.addColorStop(.55,"#101b26");grd.addColorStop(1,"#020407");ctx.fillStyle=grd;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.shadowColor="rgba(53,230,214,.35)";ctx.shadowBlur=28;ctx.strokeStyle="#35e6d6";ctx.lineWidth=10;roundRect(ctx,120,150,1360,630,36);ctx.stroke();ctx.restore();
  const body=ctx.createLinearGradient(130,170,1470,760);body.addColorStop(0,"#2b3642");body.addColorStop(.45,"#111923");body.addColorStop(1,"#05080c");ctx.fillStyle=body;roundRect(ctx,140,170,1320,590,28);ctx.fill();ctx.strokeStyle="#70899e";ctx.lineWidth=4;roundRect(ctx,140,170,1320,590,28);ctx.stroke();
  ctx.fillStyle="#071018";roundRect(ctx,210,245,1180,350,18);ctx.fill();ctx.strokeStyle="#27465b";ctx.lineWidth=3;roundRect(ctx,210,245,1180,350,18);ctx.stroke();
  ctx.fillStyle="#f4b325";ctx.font="900 54px Segoe UI, Arial";ctx.fillText("BE SAFE ACADEMY",250,320);
  ctx.fillStyle="#eaffff";ctx.font="900 34px Segoe UI, Arial";ctx.fillText("CERTIFICADO DE CONCLUSÃO",250,370);
  ctx.fillStyle="#71ff56";ctx.font="700 30px Consolas, monospace";ctx.fillText("LOAD BALANCER PROFESSIONAL",250,420);
  ctx.fillStyle="#f7fbff";ctx.font="800 44px Segoe UI, Arial";ctx.fillText(student||"Aluno",250,492);
  ctx.fillStyle="#bcd0df";ctx.font="24px Segoe UI, Arial";wrapText(ctx,"Concluiu o laboratório prático de Load Balancer, cabeamento SFP+ SR com Fibra OM3, VLAN, Self IP, Floating IP, VIP HTTPS, TLS offload, pool de servidores, health check, disponibilidade e controles de cibersegurança.",250,540,1060,32);
  ctx.fillStyle="#081016";roundRect(ctx,245,635,340,74,12);ctx.fill();roundRect(ctx,630,635,725,74,12);ctx.fill();
  ctx.fillStyle="#35e6d6";ctx.font="800 18px Consolas, monospace";ctx.fillText("DATA",275,662);ctx.fillText("INSTRUTORA",660,662);
  ctx.fillStyle="#f7fbff";ctx.font="700 24px Segoe UI, Arial";ctx.fillText(new Date().toLocaleDateString("pt-BR"),275,695);ctx.fillText("Mariana BS - Cybersecurity Engineer",660,695);
  ctx.fillStyle="#05070b";roundRect(ctx,135,805,1330,90,16);ctx.fill();ctx.strokeStyle="#2d4255";ctx.lineWidth=2;roundRect(ctx,135,805,1330,90,16);ctx.stroke();
  ctx.fillStyle="#f4b325";ctx.font="900 22px Segoe UI, Arial";ctx.fillText("Resumo aprendido",165,840);
  ctx.fillStyle="#cde0ef";ctx.font="20px Segoe UI, Arial";ctx.fillText("VIP • Pool • Health Check • TLS • HA • SFP+ • OM3 • VLAN • Publicação segura de aplicações",165,872);
  ctx.fillStyle="#2fe06f";[1280,1320,1360].forEach((x,i)=>{ctx.beginPath();ctx.arc(x,210,10,0,Math.PI*2);ctx.fill()});
  try{
    const imgs=await Promise.all(getAssetImages().map(loadImg));
    const pos=[[70,40,250,150],[1260,35,260,150],[40,700,230,150],[1300,700,230,150],[635,30,280,120]];
    imgs.forEach((img,i)=>{ctx.save();ctx.shadowColor="rgba(0,0,0,.65)";ctx.shadowBlur=18;ctx.drawImage(img,...pos[i]);ctx.restore()});
  }catch(e){}
}
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function wrapText(ctx,text,x,y,maxWidth,lineHeight){let words=text.split(" "),line="";for(let n=0;n<words.length;n++){let test=line+words[n]+" ";if(ctx.measureText(test).width>maxWidth&&n>0){ctx.fillText(line,x,y);line=words[n]+" ";y+=lineHeight}else line=test}ctx.fillText(line,x,y)}
function downloadCertificate(){
  const a=document.createElement("a");
  const safe=(student||"aluno").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase();
  a.download="certificado-load-balancer-"+safe+".png";
  a.href=$("certificateCanvas").toDataURL("image/png");
  a.click();
}

function prev(){if(idx>0){idx--;render()}}
function toast(t){$("toast").textContent=t;$("toast").classList.add("show");clearTimeout(window.tt);window.tt=setTimeout(()=>$("toast").classList.remove("show"),4200)}
setInterval(()=>{seconds++;let h=String(Math.floor(seconds/3600)).padStart(2,"0"),m=String(Math.floor((seconds%3600)/60)).padStart(2,"0"),s=String(seconds%60).padStart(2,"0");$("clock").textContent=`${h}:${m}:${s}`},1000);
render();bindInventory();updateInventory();updateStatusLights();