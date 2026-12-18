// Decorative, original SVG illustrations and the procedural hero sculpture.
(() => {
  const fixed = n => Number(n.toFixed(2));
  const svgText = (x, y, value, color = "#d5e9cf", size = 10) =>
    `<text x="${x}" y="${y}" fill="${color}" font-family="Consolas,monospace" font-size="${size}" letter-spacing="1.2">${value}</text>`;
  function frame(id, bg, line, label, body, light = false) {
    const ink = light ? "#4b5246" : "#bed6b8";
    return `<svg viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid-${id}" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="${line}" stroke-width="1"/></pattern>
        <linearGradient id="fade-${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${bg}"/><stop offset="1" stop-color="${line}"/></linearGradient>
      </defs>
      <rect width="600" height="240" fill="${bg}"/><rect width="600" height="240" fill="url(#grid-${id})" opacity=".65"/>
      ${body}
      ${svgText(20, 25, label, ink, 9)}
      <path d="M577 15v12m-6-6h12" stroke="${ink}" stroke-width="1" opacity=".8"/>
    </svg>`;
  }
  function signal(id) {
    let pts = [];
    for (let x = 0; x <= 540; x += 2) {
      const phase = x % 108;
      const peak = 39 * Math.exp(-Math.pow((phase - 29) / 9, 2));
      const shoulder = 13 * Math.exp(-Math.pow((phase - 53) / 12, 2));
      pts.push(`${30 + x},${fixed(137 - peak - shoulder + 2 * Math.sin(x * .2))}`);
    }
    const path = "M" + pts.join(" L");
    const ghost = "M" + pts.map(p => {
      const [x, y] = p.split(",").map(Number);
      return `${x},${fixed(y + 28)}`;
    }).join(" L");
    return frame(id, "#17372a", "#3c6144", "A / PHYSIOLOGICAL SIGNAL", `
      <path d="M30 151H570" stroke="#75a268" stroke-dasharray="3 5" opacity=".6"/>
      <path d="${path} L570 180 L30 180Z" fill="#a7e65a" opacity=".075"/>
      <path d="${ghost}" fill="none" stroke="#6d995b" stroke-width="1.5" opacity=".8"/>
      <path d="${path}" class="signal-trace" fill="none" stroke="#c9f775" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="59" cy="96" r="4" fill="#d3fc87"/><circle cx="59" cy="96" r="9" fill="none" stroke="#d3fc87" opacity=".45"/>
      ${svgText(20, 222, "SIGNAL / ILLUSTRATION", "#a9c6a2", 9)}
      ${svgText(489, 222, "TIME →", "#a9c6a2", 9)}
    `);
  }
  function language(id) {
    const cols = [
      [[90,78],[90,118],[90,158]],
      [[219,59],[219,98],[219,137],[219,176]],
      [[354,68],[354,108],[354,148],[354,188]],
      [[495,91],[495,139],[495,175]]
    ];
    let body = "";
    for (let c=0;c<cols.length-1;c++) for (const [x,y] of cols[c]) for (const [u,v] of cols[c+1]) {
      body += `<path d="M${x+10} ${y}C${x+55} ${y} ${u-55} ${v} ${u-10} ${v}" stroke="#8a7360" stroke-width="1" opacity=".38" fill="none"/>`;
    }
    cols.forEach((col, ci) => col.forEach(([x,y], i) => {
      body += ci === 0 || ci === 3
        ? `<rect x="${x-17}" y="${y-11}" width="34" height="22" rx="7" fill="${ci===0?"#ac6945":"#724b39"}" stroke="#f7d4af"/><path d="M${x-8} ${y-2}h16m-16 5h10" stroke="#fff0d9" stroke-width="1.6" stroke-linecap="round"/>`
        : `<circle cx="${x}" cy="${y}" r="${i%2?8:10}" fill="#79523c" stroke="#f5d2a8" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3" fill="#f8d5a8"/>`;
    }));
    return frame(id, "#e9b988", "#d39d70", "B / LANGUAGE PIPELINE", body + svgText(20,222,"INPUT  →  REPRESENTATION  →  OUTPUT","#694c39",9), true);
  }
  function evaluation(id) {
    let body = "";
    for (let i=0;i<3;i++) {
      const x=134+i*39, y=57+i*17;
      body += `<g><rect x="${x}" y="${y}" width="254" height="110" rx="13" fill="${["#465779","#677c9f","#d4e1f6"][i]}" stroke="#a5b7d3" stroke-width="1.5"/>
        <path d="M${x+22} ${y+27}h88m-88 14h146m-146 13h120m-120 13h72" stroke="${i===2?"#6882a5":"#a8bbd7"}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="${x+217}" cy="${y+31}" r="12" fill="${i===2?"#49628c":"#8b9fbc"}"/>
        <path d="M${x+211} ${y+31}l4 4 8-9" fill="none" stroke="#eef3ff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    }
    return frame(id, "#344769", "#506486", "C / MODEL EVALUATION", body + svgText(20,222,"REVIEW  /  FEEDBACK","#bacbe6",9));
  }
  function speech(id) {
    let bars = "";
    for (let i=0;i<54;i++) {
      const h = 6 + Math.abs(Math.sin(i*1.77)*Math.cos(i*.19))*44;
      const x=92+i*7.8;
      bars += `<path d="M${fixed(x)} ${fixed(135-h/2)}v${fixed(h)}" stroke="#30646a" stroke-width="3.2" stroke-linecap="round"/>`;
    }
    return frame(id, "#a9d4cd", "#8cbab4", "D / SPEECH INTERFACE", `
      <rect x="64" y="44" width="472" height="159" rx="14" fill="#d8eee6" stroke="#497972" stroke-width="1.5"/>
      <path d="M64 70H536" stroke="#8aafa4"/>
      <circle cx="80" cy="57" r="3" fill="#5b8275"/><circle cx="91" cy="57" r="3" fill="#86a99a"/><circle cx="102" cy="57" r="3" fill="#86a99a"/>
      <rect x="85" y="88" width="430" height="88" rx="9" fill="#c3e3d8"/>
      <g class="speech-bars">${bars}</g>
      ${svgText(20,222,"AUDIO  →  TEXT","#365e56",9)}
    `, true);
  }
  function chess(id) {
    const project = (a,b) => [300+(a-b)*28, 58+(a+b)*10.5];
    let board = "";
    for (let a=0;a<8;a++) for(let b=0;b<8;b++) {
      const p=[project(a,b),project(a+1,b),project(a+1,b+1),project(a,b+1)];
      board += `<polygon points="${p.map(v=>v.map(fixed).join(",")).join(" ")}" fill="${(a+b)%2?"#59766b":"#d0ddc7"}" stroke="#6b8576" stroke-width=".5"/>`;
    }
    function pawn(a,b,fill) {
      const [x,y]=project(a,b);
      return `<g transform="translate(${fixed(x)} ${fixed(y)})"><ellipse cy="3" rx="14" ry="5" fill="#26392e" opacity=".25"/><path d="M-11 0Q-9-5-7-7L-4-20Q-9-23-6-29Q0-35 6-29Q9-23 4-20L7-7Q10-5 11 0Q0 5-11 0Z" fill="${fill}" stroke="#35483a" stroke-width="1.2"/><path d="M-6-7Q0-4 6-7" fill="none" stroke="#35483a" opacity=".6"/></g>`;
    }
    return frame(id, "#b5c8af", "#a1b69d", "E / CHESS ENGINE", `
      <path d="M300 226L76 142v9l224 84 224-84v-9Z" fill="#486252"/>
      ${board}${pawn(1.5,2.5,"#e8e4cf")}${pawn(2.5,1.5,"#e8e4cf")}${pawn(3.5,4.5,"#354b3d")}${pawn(5.5,3.5,"#354b3d")}${pawn(6.5,5.5,"#354b3d")}
    `, true);
  }
  function cards(id) {
    const card = (x,y,r,suit,rank,color) => `<g transform="translate(${x} ${y}) rotate(${r})">
      <rect x="3" y="5" width="108" height="151" rx="10" fill="#604b64" opacity=".25"/>
      <rect width="108" height="151" rx="10" fill="#f8f3e8" stroke="#927f98" stroke-width="1.5"/>
      <text x="12" y="27" font-family="Georgia,serif" font-weight="bold" font-size="23" fill="${color}">${rank}</text>
      <text x="12" y="45" font-family="Georgia,serif" font-size="20" fill="${color}">${suit}</text>
      <text x="54" y="105" text-anchor="middle" font-family="Georgia,serif" font-size="52" fill="${color}">${suit}</text>
      </g>`;
    return frame(id, "#bfaecc", "#aa98b9", "F / CARD GAME", card(188,51,-16,"♠","A","#304339")+card(261,49,13,"♥","K","#a94850")+svgText(20,222,"TEXAS HOLD’EM  /  BLACKJACK","#5c4d65",9), true);
  }
  function pixel(id) {
    const palette = { D:"#433247", R:"#e85e51", H:"#ff9a72", G:"#77a45e", L:"#a7c96d", W:"#f9e8ae", B:"#a96c47" };
    const ant = [
      "......DD....DD.",
      ".....D..D..D...",
      "......DD.DD....",
      "..DDD..DDD.....",
      ".DHHHDDRRRDD...",
      "DHRRRDRRRRRRD..",
      ".DRRRDDRRRDDDD.",
      "..DDD.DDDD..DD.",
      ".....D.D.D.....",
      "....D..D..D....",
      "...DD..D..DD..."
    ];
    const berry = [
      "....GG.GG....",
      "..GGGLLLGGG..",
      "...GLLL G....".replace(" ","."),
      "..DDDDDDDDD..",
      ".DRHHRRRRRRD.",
      "DRHRWRRWRRRRD",
      "DRRRRRRRWRRRD",
      ".DRRWRRRRRRD.",
      ".DRRRRRWRRRD.",
      "..DRRWRRRRD..",
      "...DRRRRRD...",
      "....DDDDD...."
    ];
    function sprite(rows, x, y, size) {
      return rows.map((row,iy)=>Array.from(row).map((c,ix)=>palette[c]
        ? `<rect x="${x+ix*size}" y="${y+iy*size}" width="${size}" height="${size}" fill="${palette[c]}"/>` : "").join("")).join("");
    }
    let specks = "";
    [[61,72],[79,164],[523,67],[547,151],[112,110],[489,182]].forEach(([x,y],i)=>{
      specks += `<rect x="${x}" y="${y}" width="7" height="7" fill="${i%2?"#cf9e59":"#e8ad62"}"/>`;
    });
    return frame(id, "#f1ce83", "#e7bd72", "G / PIXEL PUZZLE", `
      <g shape-rendering="crispEdges">
        ${specks}
        <path d="M144 53H461V195H144Z" fill="#ad8150" opacity=".45"/>
        <path d="M137 46H454V188H137Z" fill="#f9e3a7" stroke="#74583c" stroke-width="3"/>
        <path d="M147 58H444V177H147Z" fill="#f3d18b" stroke="#bf965d" stroke-width="2"/>
        <g opacity=".45" fill="#cfaa6e"><rect x="158" y="161" width="14" height="7"/><rect x="277" y="162" width="14" height="7"/><rect x="416" y="161" width="14" height="7"/></g>
        ${sprite(ant,166,82,6)}
        ${sprite(berry,343,75,6)}
      </g>
      ${svgText(20,222,"ANT PICNIC  /  10 LEVELS","#654b34",9)}
    `, true);
  }
  const art = { signal, language, evaluation, speech, chess, cards, pixel };
  window.portfolioArt = (type, id) => (art[type] || signal)(id);

  function initSculpture() {
    const canvas = document.getElementById("signal-canvas");
    const panel = canvas?.parentElement;
    if (!canvas || !panel) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const count = 168, sides = 24, TAU = Math.PI*2;
    const sub = (a,b) => a.map((v,i)=>v-b[i]);
    const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    const norm = a => { const d=Math.hypot(...a)||1; return a.map(v=>v/d); };
    const center = t => [(1.3+.53*Math.cos(3*t))*Math.cos(2*t),(1.3+.53*Math.cos(3*t))*Math.sin(2*t),.53*Math.sin(3*t)];
    const mesh = Array.from({length:count}, (_,i) => {
      const t=i*TAU/count, c=center(t), tangent=norm(sub(center(t+.001),center(t-.001)));
      const u=norm(cross(tangent,[0,0,1])), v=norm(cross(tangent,u));
      return Array.from({length:sides},(_,j)=>{
        const a=j*TAU/sides;
        return c.map((n,k)=>n+.34*(Math.cos(a)*u[k]+Math.sin(a)*v[k]));
      });
    });
    let w=0,h=0,dpr=1,visible=true,frameId=0,last=0,phase=0,tiltX=0,tiltY=0,targetX=0,targetY=0;
    function resize() {
      const box=canvas.getBoundingClientRect();
      w=box.width; h=box.height; dpr=Math.min(window.devicePixelRatio||1,2);
      canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      draw();
    }
    function draw() {
      if (!w || !h) return;
      ctx.clearRect(0,0,w,h);
      const ax=.70+tiltX+.08*Math.sin(phase*.53), ay=-.38+tiltY+.13*Math.sin(phase*.41), az=-.28+.08*Math.sin(phase*.32);
      const [sx,cx,sy,cy,sz,cz]=[Math.sin(ax),Math.cos(ax),Math.sin(ay),Math.cos(ay),Math.sin(az),Math.cos(az)];
      const scale=Math.min(w/4.65,h/3.7);
      const points=mesh.map(row=>row.map(([x,y,z])=>{
        const y1=y*cx-z*sx,z1=y*sx+z*cx,x2=x*cy+z1*sy,z2=-x*sy+z1*cy;
        const x3=x2*cz-y1*sz,y3=x2*sz+y1*cz;
        const perspective=6/(6-z2);
        return [w*.5+x3*scale*perspective,h*.48+y3*scale*perspective,z2];
      }));
      const paths=[];
      for(let j=0;j<sides;j++) paths.push(points.map(p=>p[j]));
      for(let i=0;i<count;i+=2) paths.push([...points[i],points[i][0]]);
      paths.sort((a,b)=>a.reduce((s,p)=>s+p[2],0)/a.length-b.reduce((s,p)=>s+p[2],0)/b.length);
      for (let k=0;k<paths.length;k++) {
        const path=paths[k], depth=path.reduce((s,p)=>s+p[2],0)/path.length;
        const light=Math.max(0,Math.min(1,(depth+1.5)/3));
        ctx.beginPath(); ctx.moveTo(path[0][0],path[0][1]);
        for(let i=1;i<path.length;i++) ctx.lineTo(path[i][0],path[i][1]);
        if(k%5===0) {
          ctx.strokeStyle=`rgba(180,245,105,${.06+light*.12})`; ctx.lineWidth=3; ctx.stroke();
        }
        ctx.strokeStyle=`rgba(${Math.round(132+light*83)},${Math.round(204+light*48)},${Math.round(83+light*48)},${.24+light*.61})`;
        ctx.lineWidth=.62+light*.3; ctx.stroke();
      }
    }
    function tick(time) {
      frameId=0;
      if(!visible || reduce.matches || !window.PORTFOLIO.motion) return;
      if(!last || time-last>=33) {
        phase+=Math.min(50,last?time-last:33)*.001;
        tiltX+=(targetX-tiltX)*.07; tiltY+=(targetY-tiltY)*.07;
        draw(); last=time;
      }
      frameId=requestAnimationFrame(tick);
    }
    function start() {
      if(!frameId && visible && !reduce.matches && window.PORTFOLIO.motion) { last=0; frameId=requestAnimationFrame(tick); }
      else draw();
    }
    panel.addEventListener("pointermove", e=>{
      if(reduce.matches || !window.PORTFOLIO.motion) return;
      const r=panel.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
      targetY=(x-.5)*.65; targetX=(y-.5)*.55;
      panel.style.setProperty("--pointer-x",`${x*100}%`); panel.style.setProperty("--pointer-y",`${y*100}%`);
    });
    panel.addEventListener("pointerleave",()=>{targetX=targetY=0;});
    new ResizeObserver(resize).observe(canvas);
    if("IntersectionObserver" in window) new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      if(!visible && frameId) {cancelAnimationFrame(frameId);frameId=0;}
      if(visible) start();
    }).observe(panel);
    reduce.addEventListener("change",()=>{
      if(frameId) cancelAnimationFrame(frameId);
      frameId=0; start();
    });
    resize(); start();
  }
  initSculpture();
})();
