"use strict";
// A non-exportable per-browser key authenticates only to the paired Windows helper.
(() => {
  const base="http://127.0.0.1:18742";
  const live="https://vigneshkumarkasani.github.io";
  if(window.top!==window.self || ![live,base].includes(location.origin))return;
  if(location.origin===live && !location.pathname.startsWith("/lovi-watcher-demo/"))return;
  const flag="lovi-watcher-demo/desktop-auto";
  const encode=s=>new TextEncoder().encode(s);
  const hex=bytes=>Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,"0")).join("");
  const scheme={name:"ECDSA",namedCurve:"P-256"};
  async function store(action) {
    const db=await new Promise((ok,no)=>{
      const req=indexedDB.open("lovi-watcher-demo-pc",1);
      req.onupgradeneeded=()=>req.result.createObjectStore("keys");
      req.onsuccess=()=>ok(req.result);
      req.onerror=()=>no(Error("Allow this browser to store the pairing key."));
    });
    try{
      return await new Promise((ok,no)=>{
        const tx=db.transaction("keys","readwrite");
        const req=action(tx.objectStore("keys"));
        tx.oncomplete=()=>ok(req.result);
        tx.onabort=()=>no(Error("The browser could not save this pairing."));
      });
    }finally{db.close()}
  }
  async function identity(create){
    let pair=await store(s=>s.get("identity"));
    if(!pair){
      if(!create)throw Error("Pair this browser again to reconnect.");
      pair=await crypto.subtle.generateKey(scheme,false,["sign","verify"]);
      await store(s=>s.add(pair,"identity"));
    }
    const pub=hex(await crypto.subtle.exportKey("raw",pair.publicKey));
    const origin=location.origin;
    const id=hex(await crypto.subtle.digest("SHA-256",encode("LOVI desktop v1\n"+origin+"\n"+pub))).slice(0,32);
    async function post(path,body) {
      let res;
      try{
        res=await fetch(base+path,{method:"POST",headers:{"Content-Type":"application/json"},
          credentials:"omit",cache:"no-store",referrerPolicy:"no-referrer",redirect:"error",
          signal:AbortSignal.timeout(45000),body:JSON.stringify({pub,...body})});
      }catch{
        throw Error("Windows helper unreachable. Run Start LOVI.cmd on this PC and allow the dashboard to access this device if prompted.");
      }
      if(!res.ok){
        const info=await res.json().catch(()=>null);
        throw Error(info?.error||"Could not connect to the Windows helper.");
      }
      return res;
    }
    return {
      id,
      async request(path,body=null){
        const {nonce}=await (await post("/challenge",{})).json();
        if(!/^[a-f0-9]{64}$/.test(nonce))throw Error("Unexpected response from the Windows helper.");
        const message=JSON.stringify({nonce,origin,path,body});
        const signature=hex(await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},pair.privateKey,encode(message)));
        return post("/request",{message,signature});
      }
    };
  }
  window.LoviPC=Object.freeze({
    identity,
    remembered(){try{return localStorage.getItem(flag)==="yes"}catch{return false}},
    remember(value){try{if(value)localStorage.setItem(flag,"yes");else localStorage.removeItem(flag)}catch{}},
    async forget(){this.remember(false);await store(s=>s.delete("identity"))}
  });
})();
