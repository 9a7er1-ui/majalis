// الأدوات: لا تظهر إلا بلمس وسط الشاشة، وتختفي مع أول حركة.
const {run,ok,open,add,first,num,js,touch,D}=require('./k');run('أدوات',async b=>{const p=await open(b,{viewport:{width:834,height:1178}});await add(p,'كتاب',['full.pdf'],true);const c=p.__c=await p.context().newCDPSession(p);
const on=()=>p.evaluate(()=>!document.querySelector('#deck').classList.contains('bare')),T=(type,x,y)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y}]}),tap=async(x,y)=>{await touch(p,[{x,y}]);await p.waitForTimeout(100)};
for(const m of ['x','c','y']){await p.evaluate(m=>localStorage['mj.turn']=m,m);await first(p);await p.waitForTimeout(500);ok(m+': تُفتح الصفحة صافية',!await on());
const r=[];for(const [x,y] of [[417,220],[417,589],[417,960],[180,589],[650,589]]){await tap(x,y);r.push(await on());await tap(x,y);r.push(!await on())}ok(m+': تظهر باللمس فوق وتحت ووسط ثم تختفي',r.every(Boolean),r.join());
if(m==='c'){await tap(20,589);ok(m+': لمس الطرف لا يظهرها',!await on())}
await tap(417,589);const a=await on();await T('touchStart',417,700);let gone=null;for(let i=1;i<=12;i++){await T('touchMove',417,700-i*4);await p.waitForTimeout(16);if(gone==null&&!await on())gone=i*4}await T('touchEnd');ok(m+': تختفي مع أول حركة قبل رفع الإصبع',a&&gone!=null&&gone<=24,'بعد '+gone+' نقطة');await p.waitForTimeout(500);ok(m+': ولا ترجع وحدها',!await on());
await tap(417,589);const s=await on(),n=await num(p);if(m==='x'){await touch(p,[{x:300,y:500},{x:650,y:505}]);ok('x: تختفي مع التقليب',s&&!await on()&&await num(p)!==n);
await tap(417,589);await js(p,'forward');await p.waitForTimeout(300);ok('أزرار الشريط نفسه لا تُخفيه',await on());await tap(417,589)}else await tap(417,589);
await js(p,'leave');await p.waitForTimeout(300)}
await p.locator('[data-a=talknow]').click();await p.waitForSelector('.sheet canvas');await p.waitForTimeout(400);const q=!await on();await tap(417,300);const w=await on();await touch(p,[{x:417,y:700},{x:417,y:660}]);ok('الإلقاء كذلك',q&&w&&!await on())
})
