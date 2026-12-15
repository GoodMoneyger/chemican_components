import{r as c,j as e,P as W,u as he,A as Ce,i as ue,f as ge,k as we,c as H}from"./iframe-BhVGD4QK.js";import{u as xe}from"./index-9w7QHtzV.js";import"./preload-helper-Dp1pzeXC.js";var Se=Object.defineProperty,C=(t,a)=>Se(t,"name",{value:a,configurable:!0}),U="Switch",[ve,Ae]=ge(U),[je,q]=ve(U);function pe(t){const{__scopeSwitch:a,checked:i,children:n,defaultChecked:r,disabled:s,form:d,name:o,onCheckedChange:b,required:u,value:g="on",internal_do_not_use_render:m}=t,[f,w]=we({prop:i,defaultProp:r??!1,onChange:b,caller:U}),[k,N]=c.useState(null),[E,_]=c.useState(null),[h,p]=c.useState(null),S=xe(),R=k?!!d||!!k.closest("form"):!S,D={checked:f,setChecked:w,disabled:s,control:k,setControl:N,name:o,form:d,value:g,userClick:h,onUserClick:p,required:u,defaultChecked:r,isFormControl:R,bubbleInput:E,setBubbleInput:_};return e.jsx(je,{scope:a,...D,children:fe(m)?m(D):n})}C(pe,"SwitchProvider");var ye="SwitchTrigger",Ne=c.forwardRef(C(function({__scopeSwitch:a,onClick:i,...n},r){const{control:s,form:d,value:o,disabled:b,checked:u,required:g,setControl:m,setChecked:f,onUserClick:w,isFormControl:k,bubbleInput:N}=q(ye,a),E=he(r,m),_=c.useRef(u);return c.useEffect(()=>{const h=d?s==null?void 0:s.ownerDocument.getElementById(d):s==null?void 0:s.form;if(h instanceof HTMLFormElement){const p=C(()=>f(_.current),"reset");return h.addEventListener("reset",p),()=>h.removeEventListener("reset",p)}},[s,d,f]),e.jsx(W.button,{type:"button",role:"switch","aria-checked":u,"aria-required":g,"data-state":L(u),"data-disabled":b?"":void 0,disabled:b,value:o,...n,ref:E,onClick:ue(i,h=>{const p=h.isPropagationStopped();w({requestedChecked:!u,hasConsumerStoppedPropagation:p}),f(S=>!S),N&&k&&(p||h.stopPropagation())})})},"SwitchTrigger")),Ee=c.forwardRef(C(function(a,i){const{__scopeSwitch:n,name:r,checked:s,defaultChecked:d,required:o,disabled:b,value:u,onCheckedChange:g,form:m,...f}=a;return e.jsx(pe,{__scopeSwitch:n,checked:s,defaultChecked:d,disabled:b,required:o,onCheckedChange:g,name:r,form:m,value:u,internal_do_not_use_render:({isFormControl:w})=>e.jsxs(e.Fragment,{children:[e.jsx(Ne,{...f,ref:i,__scopeSwitch:n}),w&&e.jsx(Ie,{__scopeSwitch:n})]})})},"Switch")),_e="SwitchThumb",Re=c.forwardRef(C(function(a,i){const{__scopeSwitch:n,...r}=a,s=q(_e,n);return e.jsx(W.span,{"data-state":L(s.checked),"data-disabled":s.disabled?"":void 0,...r,ref:i})},"SwitchThumb")),Pe="SwitchBubbleInput",Ie=c.forwardRef(C(function({__scopeSwitch:a,onClick:i,...n},r){const{control:s,userClick:d,checked:o,defaultChecked:b,required:u,disabled:g,name:m,value:f,form:w,bubbleInput:k,setBubbleInput:N}=q(Pe,a),E=he(r,N),_=Ce(s),h=c.useRef(!1),p=c.useRef(o),S=c.useRef(d),R=c.useRef(null);c.useEffect(()=>{const x=k;if(!x)return;const be=window.HTMLInputElement.prototype,O=Object.getOwnPropertyDescriptor(be,"checked").set;if(!O)return;const F=p.current!==o;p.current=o;const me=d!==null&&d!==S.current;if(S.current=d,me)R.current=F?null:d,F&&O.call(x,o),x.dispatchEvent(new Event("click",{bubbles:!d.hasConsumerStoppedPropagation}));else if(F){const A=R.current;R.current=null;const ke=(A==null?void 0:A.requestedChecked)===o;h.current=!0,O.call(x,o),x.dispatchEvent(new Event("click",{bubbles:!(ke&&A.hasConsumerStoppedPropagation)})),h.current=!1}},[k,o,d]);const D=c.useRef(o);return e.jsx(W.input,{type:"checkbox","aria-hidden":!0,defaultChecked:b??D.current,required:u,disabled:g,name:m,value:f,form:w,...n,tabIndex:-1,ref:E,onClick:ue(i,x=>{h.current&&x.stopPropagation()}),style:{...n.style,..._,position:"absolute",pointerEvents:"none",opacity:0,margin:0,transform:"translateX(-100%)"}})},"SwitchBubbleInput"));function fe(t){return typeof t=="function"}C(fe,"isFunction");function L(t){return t?"checked":"unchecked"}C(L,"getState");const l=c.forwardRef(({className:t,label:a,id:i,...n},r)=>{const s=i||(a?`switch-${a}`:void 0),d=e.jsx(Ee,{ref:r,id:s,"data-slot":"switch",className:H(`peer data-[state=checked]:enabled:bg-status-success
        data-[state=unchecked]:enabled:bg-shape-accent-gray-soft
        data-[state=checked]:disabled:bg-interactive-neutral-selected
        data-[state=unchecked]:disabled:bg-interactive-disabled h-6 w-10
        data-[state=checked]:enabled:hover:bg-shape-interactive-primary-hover
        data-[state=unchecked]:enabled:hover:bg-shape-accent-gray-strong
        focus-visible:ring-interactive-focused inline-flex shrink-0
        cursor-pointer items-center rounded-full transition-all outline-none
        focus-visible:ring-[3px] disabled:cursor-not-allowed`,t),...n,children:e.jsx(Re,{"data-slot":"switch-thumb",className:H(`data-[state=checked]:bg-shape-interactive-inverse size-4
          data-[state=unchecked]:not-data-disabled:bg-shape-accent-gray-pale
          data-[state=unchecked]:data-disabled:bg-shape-interactive-inverse
          data-[state=checked]:translate-x-5
          data-[state=unchecked]:translate-x-1 pointer-events-none block
          rounded-full ring-0 transition-transform`)})});return a?e.jsxs("div",{className:"gap-3 flex items-center",children:[d,e.jsx("label",{htmlFor:s,className:"text-body-primary font-semibold cursor-pointer select-none",children:a})]}):d});l.displayName="Switch";l.__docgenInfo={description:"",methods:[],displayName:"Switch",props:{label:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},id:{required:!1,tsType:{name:"string"},description:""}}};const Oe={title:"Components/Switch",component:l,argTypes:{label:{control:{type:"text"}},disabled:{control:{type:"boolean"}},defaultChecked:{control:{type:"boolean"}},onCheckedChange:{action:"changed",table:{disable:!0}}},parameters:{design:{type:"figma"},radixDocs:{primitive:"Switch",url:"https://www.radix-ui.com/primitives/docs/components/switch"}}},T=t=>{const[a,i]=c.useState(t.defaultChecked||!1);return e.jsx(l,{...t,checked:a,onCheckedChange:n=>{var r;i(n),(r=t.onCheckedChange)==null||r.call(t,n)}})},P=T.bind({});P.args={disabled:!1,defaultChecked:!1};const v=T.bind({});v.args={label:"Enable notifications",disabled:!1,defaultChecked:!1};v.parameters={docs:{description:{story:"Switch with a label. The label is properly linked to the switch control using htmlFor for better accessibility. Clicking the label will toggle the switch."}}};const I=T.bind({});I.args={label:"Enable notifications",disabled:!1,defaultChecked:!0};const M=T.bind({});M.args={label:"Enable notifications",disabled:!0,defaultChecked:!1};const B=T.bind({});B.args={label:"Enable notifications",disabled:!0,defaultChecked:!0};const j=()=>e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"mb-3 text-lg font-semibold",children:"Default States"}),e.jsxs("div",{className:"gap-3 flex flex-col",children:[e.jsx(l,{label:"Unchecked"}),e.jsx(l,{label:"Checked",defaultChecked:!0})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"mb-3 text-lg font-semibold",children:"Disabled States"}),e.jsxs("div",{className:"gap-3 flex flex-col",children:[e.jsx(l,{label:"Disabled Unchecked",disabled:!0}),e.jsx(l,{label:"Disabled Checked",disabled:!0,defaultChecked:!0})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"mb-3 text-lg font-semibold",children:"Without Label"}),e.jsxs("div",{className:"gap-3 flex flex-col",children:[e.jsx(l,{}),e.jsx(l,{defaultChecked:!0}),e.jsx(l,{disabled:!0})]})]})]});j.parameters={docs:{description:{story:"Comprehensive view of all switch states including enabled, checked, and disabled variations, both with and without labels."}}};const y=()=>{const[t,a]=c.useState(!1),[i,n]=c.useState(!0),[r,s]=c.useState(!1);return e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"rounded-md p-4 border",children:[e.jsx("h3",{className:"mb-4 text-lg font-semibold",children:"Settings"}),e.jsxs("div",{className:"gap-4 flex flex-col",children:[e.jsx(l,{label:"Airplane Mode",checked:t,onCheckedChange:a}),e.jsx(l,{label:"Wi-Fi",checked:i,onCheckedChange:n,disabled:t}),e.jsx(l,{label:"Bluetooth",checked:r,onCheckedChange:s,disabled:t})]})]}),e.jsxs("div",{className:"text-sm text-body-secondary",children:[e.jsx("p",{children:"Current state:"}),e.jsxs("ul",{className:"ml-4 mt-2 list-disc",children:[e.jsxs("li",{children:["Airplane Mode: ",t?"On":"Off"]}),e.jsxs("li",{children:["Wi-Fi: ",i?"On":"Off"]}),e.jsxs("li",{children:["Bluetooth: ",r?"On":"Off"]})]})]})]})};y.parameters={docs:{description:{story:"Example of controlled switches with interdependent states. When Airplane Mode is enabled, Wi-Fi and Bluetooth switches become disabled."}}};j.__docgenInfo={description:"",methods:[],displayName:"AllStates"};y.__docgenInfo={description:"",methods:[],displayName:"ControlledExample"};var z,G,$;P.parameters={...P.parameters,docs:{...(z=P.parameters)==null?void 0:z.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.defaultChecked || false);
  return <Switch {...args} checked={checked} onCheckedChange={newChecked => {
    setChecked(newChecked);
    args.onCheckedChange?.(newChecked);
  }} />;
}`,...($=(G=P.parameters)==null?void 0:G.docs)==null?void 0:$.source}}};var X,J,K;v.parameters={...v.parameters,docs:{...(X=v.parameters)==null?void 0:X.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.defaultChecked || false);
  return <Switch {...args} checked={checked} onCheckedChange={newChecked => {
    setChecked(newChecked);
    args.onCheckedChange?.(newChecked);
  }} />;
}`,...(K=(J=v.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,V,Y;I.parameters={...I.parameters,docs:{...(Q=I.parameters)==null?void 0:Q.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.defaultChecked || false);
  return <Switch {...args} checked={checked} onCheckedChange={newChecked => {
    setChecked(newChecked);
    args.onCheckedChange?.(newChecked);
  }} />;
}`,...(Y=(V=I.parameters)==null?void 0:V.docs)==null?void 0:Y.source}}};var Z,ee,te;M.parameters={...M.parameters,docs:{...(Z=M.parameters)==null?void 0:Z.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.defaultChecked || false);
  return <Switch {...args} checked={checked} onCheckedChange={newChecked => {
    setChecked(newChecked);
    args.onCheckedChange?.(newChecked);
  }} />;
}`,...(te=(ee=M.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var se,ae,ce;B.parameters={...B.parameters,docs:{...(se=B.parameters)==null?void 0:se.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.defaultChecked || false);
  return <Switch {...args} checked={checked} onCheckedChange={newChecked => {
    setChecked(newChecked);
    args.onCheckedChange?.(newChecked);
  }} />;
}`,...(ce=(ae=B.parameters)==null?void 0:ae.docs)==null?void 0:ce.source}}};var ne,de,re;j.parameters={...j.parameters,docs:{...(ne=j.parameters)==null?void 0:ne.docs,source:{originalSource:`() => {
  return <div className="space-y-6">
      <div>
        <h3 className="mb-3 text-lg font-semibold">Default States</h3>
        <div className="gap-3 flex flex-col">
          <Switch label="Unchecked" />
          <Switch label="Checked" defaultChecked />
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-lg font-semibold">Disabled States</h3>
        <div className="gap-3 flex flex-col">
          <Switch label="Disabled Unchecked" disabled />
          <Switch label="Disabled Checked" disabled defaultChecked />
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-lg font-semibold">Without Label</h3>
        <div className="gap-3 flex flex-col">
          <Switch />
          <Switch defaultChecked />
          <Switch disabled />
        </div>
      </div>
    </div>;
}`,...(re=(de=j.parameters)==null?void 0:de.docs)==null?void 0:re.source}}};var ie,oe,le;y.parameters={...y.parameters,docs:{...(ie=y.parameters)==null?void 0:ie.docs,source:{originalSource:`() => {
  const [airplaneMode, setAirplaneMode] = useState(false);
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(false);
  return <div className="space-y-4">
      <div className="rounded-md p-4 border">
        <h3 className="mb-4 text-lg font-semibold">Settings</h3>
        <div className="gap-4 flex flex-col">
          <Switch label="Airplane Mode" checked={airplaneMode} onCheckedChange={setAirplaneMode} />
          <Switch label="Wi-Fi" checked={wifi} onCheckedChange={setWifi} disabled={airplaneMode} />
          <Switch label="Bluetooth" checked={bluetooth} onCheckedChange={setBluetooth} disabled={airplaneMode} />
        </div>
      </div>
      <div className="text-sm text-body-secondary">
        <p>Current state:</p>
        <ul className="ml-4 mt-2 list-disc">
          <li>Airplane Mode: {airplaneMode ? 'On' : 'Off'}</li>
          <li>Wi-Fi: {wifi ? 'On' : 'Off'}</li>
          <li>Bluetooth: {bluetooth ? 'On' : 'Off'}</li>
        </ul>
      </div>
    </div>;
}`,...(le=(oe=y.parameters)==null?void 0:oe.docs)==null?void 0:le.source}}};const Fe=["Default","WithLabel","Checked","Disabled","DisabledChecked","AllStates","ControlledExample"];export{j as AllStates,I as Checked,y as ControlledExample,P as Default,M as Disabled,B as DisabledChecked,v as WithLabel,Fe as __namedExportsOrder,Oe as default};
