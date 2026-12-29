// العودة من الخلفية بمقاس قديم، وشريط الساعة.
const {run,ok,open,add,first,num,js,touch,D}=require('./k');run('عودة',async b=>{const p=await open(b,{viewport:{width:1210,height:834}});await add(p,'كتاب',['marg.pdf'],true);
const cdp=await p.context().newCDPSession(p);await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:32,bottom:20}});
for(const mode of ['c','x']){await p.evaluate(m=>localStorage['mj.turn']=m,mode);await first(p);await p.waitForTimeout(600);
// يتغير المقاس ولا يصل أي إشعار
await p.evaluate(()=>{window.__s=e=>e.stopImmediatePropagation()});await p.evaluate(()=>{const o=window.dispatchEvent;for(const t of ['resize','orientationchange','focus'])window.addEventListener(t,window.__s,true)});
await p.setViewportSize({width:834,height:1210});await p.waitForTimeout(2300);
const g=await p.evaluate(()=>{const r=e=>document.querySelector(e).getBoundingClientRect(),s=r('.sheet'),d=r('#stage');return {sheet:[Math.round(s.left),Math.round(s.right)],top:d.top,bottom:d.bottom,cap:r('#cap').height,w:innerWidth,h:innerHeight}});
ok(mode+': الصفحة بعرض الشاشة بعد العودة',g.sheet[0]>=-1&&g.sheet[1]<=835&&g.sheet[1]-g.sheet[0]>700,JSON.stringify(g));ok(mode+': لا فراغ أسود تحتها، وتبدأ تحت الساعة',g.bottom>=g.h&&g.top===32&&g.cap===32);
await js(p,'num').catch(()=>{});await p.evaluate(()=>document.querySelector('dialog').open&&document.querySelector('dialog').close());if(mode==='c')await p.evaluate(()=>document.querySelector('#stage').scrollBy(0,500));await p.evaluate(()=>document.querySelector('#deck').classList.remove('bare'));await p.waitForTimeout(400);await p.screenshot({path:D+'/v_'+mode+'.png'});await js(p,'leave');await p.waitForTimeout(300);await p.setViewportSize({width:1210,height:834});await p.waitForTimeout(300)}
})
