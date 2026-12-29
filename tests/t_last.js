// التكبير العمودي لا يُسقط آخر سطر.
const {run,ok,open,add,first,num,js,touch,D}=require('./k');run('آخر سطر',async b=>{const p=await open(b,{viewport:{width:834,height:1178}});await add(p,'كتاب',['full.pdf'],true);await p.evaluate(()=>localStorage['mj.turn']='x');await first(p);await p.waitForTimeout(500);
// نص الصفحة على الشاشة: أول سطر وآخره بالبكسل، من اللوحة المرسومة
const see=()=>p.evaluate(()=>{const c=document.querySelector('.sheet canvas'),q=c.getBoundingClientRect(),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let t=1e9,m=0,l=1e9,r=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4]<120){if(y<t)t=y;m=y;if(x<l)l=x;if(x>r)r=x}const k=q.height/c.height;return {top:Math.round(q.top+t*k),bottom:Math.round(q.top+m*k),l:Math.round(q.left+l*k),r:Math.round(innerWidth-q.left-r*k),H:innerHeight,w:document.querySelector('.sheet').offsetWidth}});
const z=async v=>{await p.evaluate(async v=>{const m=await import('/app/reader.mjs');for(let i=0;i<20&&m.state().zoom>1;i++){document.querySelector('[data-a=zoomout]').click();await new Promise(r=>setTimeout(r,60))}},v);await p.waitForTimeout(300);
const c=p.__c??=await p.context().newCDPSession(p),T=(type,g)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:g?[{x:417-g/2,y:600,id:1},{x:417+g/2,y:600,id:2}]:[]});if(v>1){await T('touchStart',300);for(let i=1;i<=6;i++)await T('touchMove',300+300*(v-1)*i/6);await T('touchEnd');await p.waitForTimeout(600)}return p.evaluate(async()=>(await import('/app/reader.mjs')).state().zoom)};
await js(p,'opts');await p.locator('dialog [data-crop=auto]').click();await p.waitForTimeout(500);await p.locator('dialog [data-a=close]').click();await js(p,'forward');await p.waitForTimeout(500);
const a=await see();console.log('   أصلية',JSON.stringify(a));
let i=0;for(const v of [1.06,1.1,1.13]){const got=await z(v),e=await see();ok('تكبير '+got.toFixed(2)+': أول النص وآخره ظاهران',got>1&&e.top>=0&&e.bottom<=e.H,JSON.stringify(e));await p.screenshot({path:D+'/l'+(i++)+'.png'})}
const n0=await num(p);await js(p,'forward');await p.waitForTimeout(600);const f=await see();ok('التالية تنتقل بلمسة واحدة وتظهر كاملة',await num(p)!==n0&&f.top>=0&&f.bottom<=f.H,JSON.stringify(f));
// تكبير لا يتسع له: البقية أولًا ثم الصفحة التالية
await z(1.7);await p.evaluate(()=>document.querySelector('#stage').scrollTop=0);const n1=await num(p);let k=0,last;for(;k<4;k++){last=await see();await touch(p,[{x:300,y:500},{x:650,y:510}]);await p.waitForTimeout(900);if(await num(p)!==n1)break}ok('تكبير كبير: لا ينتقل قبل ظهور آخر سطر',k>=1&&k<4&&last.bottom<=last.H,k+' '+JSON.stringify(last));
await js(p,'back');await p.waitForTimeout(500);ok('السابقة ترجع بلمسة',await num(p)===n1);
})
