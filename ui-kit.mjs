const x=`
.kit-ask, .kit-toast {
  --k-text: var(--ui-text, var(--ink, #18191b));
  --k-muted: var(--ui-muted, var(--muted, #636870));
  --k-line: var(--ui-line, var(--edge, #dcdcd9));
  --k-panel: var(--panel, #fff);
  font: 400 14px/20px 'IBM Plex Sans', system-ui, sans-serif;
  color: var(--k-text);
}
dialog.kit-ask {
  box-sizing: border-box;
  width: min(420px, calc(100vw - 32px));
  margin: auto;
  padding: 20px;
  border: 1px solid var(--k-line);
  border-radius: 14px;
  background: var(--k-panel);
  box-shadow: 0 18px 60px #18191b33;
}
dialog.kit-ask::backdrop { background: #18191b4d; }
dialog.kit-ask h2 { margin: 0; padding: 0; font: 600 17px/24px 'IBM Plex Sans', system-ui, sans-serif; color: inherit; }
dialog.kit-ask p { margin: 6px 0 0; color: var(--k-muted); font-size: 14px; line-height: 20px; }
dialog.kit-ask input {
  box-sizing: border-box; width: 100%; height: 36px; margin: 14px 0 0; padding: 0 10px;
  border: 1px solid var(--k-line); border-radius: 8px; background: transparent; color: inherit; font: inherit;
}
dialog.kit-ask input:focus-visible { outline: 2px solid #a83244; outline-offset: 0; }
.kit-acts { display: flex; justify-content: flex-end; gap: 8px; margin-top: 20px; }
.kit-acts button, .kit-toast button {
  box-sizing: border-box; min-height: 36px; margin: 0; padding: 0 14px; border: 1px solid var(--k-line); border-radius: 8px;
  background: transparent; color: inherit; font: 500 14px/20px 'IBM Plex Sans', system-ui, sans-serif; cursor: pointer;
}
.kit-acts button:hover, .kit-toast button:hover { border-color: #a83244; }
.kit-acts button:focus-visible, .kit-toast button:focus-visible { outline: 2px solid #a83244; outline-offset: 2px; }
.kit-acts button.kit-main { border-color: #8b2635; background: #8b2635; color: #f2f2f0; }
.kit-acts button.kit-main:hover { border-color: #a83244; background: #a83244; }
.kit-toasts {
  position: fixed; z-index: 10000; inset: auto auto 64px 50%; transform: translateX(-50%);
  display: grid; justify-items: center; gap: 8px; margin: 0; padding: 0; border: 0; background: none; overflow: visible;
  pointer-events: none;
}
.kit-toast {
  display: flex; align-items: center; gap: 12px; max-width: min(560px, calc(100vw - 32px)); min-height: 24px; padding: 8px 8px 8px 16px;
  border: 1px solid var(--k-line); border-radius: 12px; background: var(--k-panel); box-shadow: 0 5px 25px #2b182622;
  pointer-events: auto;
}
.kit-toast span { padding: 4px 8px 4px 0; }
.kit-toast[data-kind='error'] { box-shadow: inset 3px 0 0 #d94e4e, 0 5px 25px #2b182622; }
.kit-toast button { min-height: 28px; padding: 0 10px; color: var(--ui-accent-ink, var(--accent, #8b2635)); }
@media (prefers-reduced-motion: no-preference) {
  .kit-toast, dialog.kit-ask[open] { animation: kit-in 140ms cubic-bezier(.2,.8,.2,1); }
  @keyframes kit-in { from { opacity: 0; translate: 0 4px; } }
}
@media (pointer: coarse) { .kit-acts button, .kit-toast button { min-height: 44px; } }
`;function u(){document.getElementById("uiKit")||document.head.append(Object.assign(document.createElement("style"),{id:"uiKit",textContent:x}))}const r=(n,i="",t="")=>Object.assign(document.createElement(n),i?{textContent:i}:{},t?{className:t}:{});function k(n,i,t){return u(),new Promise(o=>{const e=document.createElement("dialog"),p=r("div","","kit-acts"),s=r("button",i.no??"Cancel"),a=r("button",i.yes,"kit-main"),c=r("h2",n);e.className="kit-ask",c.id="kitAsk"+Date.now(),e.setAttribute("aria-labelledby",c.id),s.type=a.type="button";let l=!1;s.onclick=()=>e.close(),a.onclick=()=>{l=!0,e.close()},e.onkeydown=d=>{d.stopPropagation(),d.key==="Enter"&&d.target===t&&(d.preventDefault(),a.click())},e.onclose=()=>{e.remove(),o(l)},p.append(s,a),e.append(c),i.detail&&e.append(r("p",i.detail)),t&&e.append(t),e.append(p),document.body.append(e),e.showModal(),t?(t.focus(),t.select()):a.focus({focusVisible:!1})})}const b=(n,i)=>k(n,i);async function m(n,i="",t="Save"){const o=document.createElement("input");return o.type="text",o.value=i,o.setAttribute("aria-label",n),await k(n,{yes:t},o)&&o.value.trim()||null}function g(n,i={}){u();let t=document.querySelector(".kit-toasts");for(t||(t=r("div","","kit-toasts"),t.setAttribute("role","status"),t.setAttribute("aria-live","polite"),t.setAttribute("popover","manual"),document.body.append(t)),t.matches(":popover-open")&&t.hidePopover(),t.showPopover();t.children.length>2;)t.firstElementChild.remove();const o=r("div","","kit-toast");o.dataset.kind=i.kind??"info",o.append(r("span",n));let e;const p=()=>{clearTimeout(e),o.remove()},s=()=>{clearTimeout(e),e=setTimeout(p,i.action||i.kind==="error"?8e3:4e3)};if(i.action){const a=r("button",i.action);a.type="button",a.onclick=()=>{p(),i.run?.()},o.append(a)}return o.onpointerenter=o.onfocus=()=>clearTimeout(e),o.addEventListener("focusin",()=>clearTimeout(e)),o.onpointerleave=s,o.addEventListener("focusout",s),t.append(o),s(),p}export{b as ask,m as askName,g as toast};
