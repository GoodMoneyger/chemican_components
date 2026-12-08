import{r as c,j as e,n as F,u as le,A as Ce,o as he,f as ge,k as we,c as L}from"./iframe-Nf_6hgOg.js";import"./preload-helper-Dp1pzeXC.js";var xe=Object.defineProperty,C=(t,a)=>xe(t,"name",{value:a,configurable:!0}),W="Switch",[Se,Te]=ge(W),[ve,U]=Se(W);function ue(t){const{__scopeSwitch:a,checked:i,children:n,defaultChecked:r,disabled:s,form:d,name:o,onCheckedChange:b,required:u,value:g="on",internal_do_not_use_render:m}=t,[f,w]=we({prop:i,defaultProp:r??!1,onChange:b,caller:W}),[k,E]=c.useState(null),[_,R]=c.useState(null),[h,p]=c.useState(null),S=k?!!d||!!k.closest("form"):!0,v={checked:f,setChecked:w,disabled:s,control:k,setControl:E,name:o,form:d,value:g,userClick:h,onUserClick:p,required:u,defaultChecked:r,isFormControl:S,bubbleInput:_,setBubbleInput:R};return e.jsx(ve,{scope:a,...v,children:pe(m)?m(v):n})}C(ue,"SwitchProvider");var je="SwitchTrigger",Ne=c.forwardRef(C(function({__scopeSwitch:a,onClick:i,...n},r){const{control:s,form:d,value:o,disabled:b,checked:u,required:g,setControl:m,setChecked:f,onUserClick:w,isFormControl:k,bubbleInput:E}=U(je,a),_=le(r,m),R=c.useRef(u);return c.useEffect(()=>{const h=d?s==null?void 0:s.ownerDocument.getElementById(d):s==null?void 0:s.form;if(h instanceof HTMLFormElement){const p=C(()=>f(R.current),"reset");return h.addEventListener("reset",p),()=>h.removeEventListener("reset",p)}},[s,d,f]),e.jsx(F.button,{type:"button",role:"switch","aria-checked":u,"aria-required":g,"data-state":q(u),"data-disabled":b?"":void 0,disabled:b,value:o,...n,ref:_,onClick:he(i,h=>{const p=h.isPropagationStopped();w({requestedChecked:!u,hasConsumerStoppedPropagation:p}),f(S=>!S),E&&k&&(p||h.stopPropagation())})})},"SwitchTrigger")),ye=c.forwardRef(C(function(a,i){const{__scopeSwitch:n,name:r,checked:s,defaultChecked:d,required:o,disabled:b,value:u,onCheckedChange:g,form:m,...f}=a;return e.jsx(ue,{__scopeSwitch:n,checked:s,defaultChecked:d,disabled:b,required:o,onCheckedChange:g,name:r,form:m,value:u,internal_do_not_use_render:({isFormControl:w})=>e.jsxs(e.Fragment,{children:[e.jsx(Ne,{...f,ref:i,__scopeSwitch:n}),w&&e.jsx(Me,{__scopeSwitch:n})]})})},"Switch")),Ee="SwitchThumb",_e=c.forwardRef(C(function(a,i){const{__scopeSwitch:n,...r}=a,s=U(Ee,n);return e.jsx(F.span,{"data-state":q(s.checked),"data-disabled":s.disabled?"":void 0,...r,ref:i})},"SwitchThumb")),Re="SwitchBubbleInput",Me=c.forwardRef(C(function({__scopeSwitch:a,onClick:i,...n},r){const{control:s,userClick:d,checked:o,defaultChecked:b,required:u,disabled:g,name:m,value:f,form:w,bubbleInput:k,setBubbleInput:E}=U(Re,a),_=le(r,E),R=Ce(s),h=c.useRef(!1),p=c.useRef(o),S=c.useRef(d),v=c.useRef(null);c.useEffect(()=>{const x=k;if(!x)return;const be=window.HTMLInputElement.prototype,A=Object.getOwnPropertyDescriptor(be,"checked").set;if(!A)return;const O=p.current!==o;p.current=o;const me=d!==null&&d!==S.current;if(S.current=d,me)v.current=O?null:d,O&&A.call(x,o),x.dispatchEvent(new Event("click",{bubbles:!d.hasConsumerStoppedPropagation}));else if(O){const D=v.current;v.current=null;const ke=(D==null?void 0:D.requestedChecked)===o;h.current=!0,A.call(x,o),x.dispatchEvent(new Event("click",{bubbles:!(ke&&D.hasConsumerStoppedPropagation)})),h.current=!1}},[k,o,d]);const fe=c.useRef(o);return e.jsx(F.input,{type:"checkbox","aria-hidden":!0,defaultChecked:b??fe.current,required:u,disabled:g,name:m,value:f,form:w,...n,tabIndex:-1,ref:_,onClick:he(i,x=>{h.current&&x.stopPropagation()}),style:{...n.style,...R,position:"absolute",pointerEvents:"none",opacity:0,margin:0,transform:"translateX(-100%)"}})},"SwitchBubbleInput"));function pe(t){return typeof t=="function"}C(pe,"isFunction");function q(t){return t?"checked":"unchecked"}C(q,"getState");const l=c.forwardRef(({className:t,label:a,id:i,...n},r)=>{const s=i||(a?`switch-${a}`:void 0),d=e.jsx(ye,{ref:r,id:s,"data-slot":"switch",className:L(`peer data-[state=checked]:enabled:bg-status-success
        data-[state=unchecked]:enabled:bg-shape-accent-gray-soft
        data-[state=checked]:disabled:bg-interactive-neutral-selected
        data-[state=unchecked]:disabled:bg-interactive-disabled h-6 w-10
        data-[state=checked]:enabled:hover:bg-shape-interactive-primary-hover
        data-[state=unchecked]:enabled:hover:bg-shape-accent-gray-strong
        focus-visible:ring-interactive-focused inline-flex shrink-0
        cursor-pointer items-center rounded-full transition-all outline-none
        focus-visible:ring-[3px] disabled:cursor-not-allowed`,t),...n,children:e.jsx(_e,{"data-slot":"switch-thumb",className:L(`data-[state=checked]:bg-shape-interactive-inverse size-4
          data-[state=unchecked]:not-data-disabled:bg-shape-accent-gray-pale
          data-[state=unchecked]:data-disabled:bg-shape-interactive-inverse
          data-[state=checked]:translate-x-5
          data-[state=unchecked]:translate-x-1 pointer-events-none block
          rounded-full ring-0 transition-transform`)})});return a?e.jsxs("div",{className:"gap-3 flex items-center",children:[d,e.jsx("label",{htmlFor:s,className:"text-body-primary font-semibold cursor-pointer select-none",children:a})]}):d});l.displayName="Switch";l.__docgenInfo={description:"",methods:[],displayName:"Switch",props:{label:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},id:{required:!1,tsType:{name:"string"},description:""}}};const De={title:"Components/Switch",component:l,argTypes:{label:{control:{type:"text"}},disabled:{control:{type:"boolean"}},defaultChecked:{control:{type:"boolean"}},onCheckedChange:{action:"changed",table:{disable:!0}}},parameters:{design:{type:"figma"},radixDocs:{primitive:"Switch",url:"https://www.radix-ui.com/primitives/docs/components/switch"}}},T=t=>{const[a,i]=c.useState(t.defaultChecked||!1);return e.jsx(l,{...t,checked:a,onCheckedChange:n=>{var r;i(n),(r=t.onCheckedChange)==null||r.call(t,n)}})},M=T.bind({});M.args={disabled:!1,defaultChecked:!1};const j=T.bind({});j.args={label:"Enable notifications",disabled:!1,defaultChecked:!1};j.parameters={docs:{description:{story:"Switch with a label. The label is properly linked to the switch control using htmlFor for better accessibility. Clicking the label will toggle the switch."}}};const P=T.bind({});P.args={label:"Enable notifications",disabled:!1,defaultChecked:!0};const I=T.bind({});I.args={label:"Enable notifications",disabled:!0,defaultChecked:!1};const B=T.bind({});B.args={label:"Enable notifications",disabled:!0,defaultChecked:!0};const N=()=>e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"mb-3 text-lg font-semibold",children:"Default States"}),e.jsxs("div",{className:"gap-3 flex flex-col",children:[e.jsx(l,{label:"Unchecked"}),e.jsx(l,{label:"Checked",defaultChecked:!0})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"mb-3 text-lg font-semibold",children:"Disabled States"}),e.jsxs("div",{className:"gap-3 flex flex-col",children:[e.jsx(l,{label:"Disabled Unchecked",disabled:!0}),e.jsx(l,{label:"Disabled Checked",disabled:!0,defaultChecked:!0})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"mb-3 text-lg font-semibold",children:"Without Label"}),e.jsxs("div",{className:"gap-3 flex flex-col",children:[e.jsx(l,{}),e.jsx(l,{defaultChecked:!0}),e.jsx(l,{disabled:!0})]})]})]});N.parameters={docs:{description:{story:"Comprehensive view of all switch states including enabled, checked, and disabled variations, both with and without labels."}}};const y=()=>{const[t,a]=c.useState(!1),[i,n]=c.useState(!0),[r,s]=c.useState(!1);return e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"rounded-md p-4 border",children:[e.jsx("h3",{className:"mb-4 text-lg font-semibold",children:"Settings"}),e.jsxs("div",{className:"gap-4 flex flex-col",children:[e.jsx(l,{label:"Airplane Mode",checked:t,onCheckedChange:a}),e.jsx(l,{label:"Wi-Fi",checked:i,onCheckedChange:n,disabled:t}),e.jsx(l,{label:"Bluetooth",checked:r,onCheckedChange:s,disabled:t})]})]}),e.jsxs("div",{className:"text-sm text-body-secondary",children:[e.jsx("p",{children:"Current state:"}),e.jsxs("ul",{className:"ml-4 mt-2 list-disc",children:[e.jsxs("li",{children:["Airplane Mode: ",t?"On":"Off"]}),e.jsxs("li",{children:["Wi-Fi: ",i?"On":"Off"]}),e.jsxs("li",{children:["Bluetooth: ",r?"On":"Off"]})]})]})]})};y.parameters={docs:{description:{story:"Example of controlled switches with interdependent states. When Airplane Mode is enabled, Wi-Fi and Bluetooth switches become disabled."}}};N.__docgenInfo={description:"",methods:[],displayName:"AllStates"};y.__docgenInfo={description:"",methods:[],displayName:"ControlledExample"};var H,z,G;M.parameters={...M.parameters,docs:{...(H=M.parameters)==null?void 0:H.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.defaultChecked || false);
  return <Switch {...args} checked={checked} onCheckedChange={newChecked => {
    setChecked(newChecked);
    args.onCheckedChange?.(newChecked);
  }} />;
}`,...(G=(z=M.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var $,X,J;j.parameters={...j.parameters,docs:{...($=j.parameters)==null?void 0:$.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.defaultChecked || false);
  return <Switch {...args} checked={checked} onCheckedChange={newChecked => {
    setChecked(newChecked);
    args.onCheckedChange?.(newChecked);
  }} />;
}`,...(J=(X=j.parameters)==null?void 0:X.docs)==null?void 0:J.source}}};var K,Q,V;P.parameters={...P.parameters,docs:{...(K=P.parameters)==null?void 0:K.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.defaultChecked || false);
  return <Switch {...args} checked={checked} onCheckedChange={newChecked => {
    setChecked(newChecked);
    args.onCheckedChange?.(newChecked);
  }} />;
}`,...(V=(Q=P.parameters)==null?void 0:Q.docs)==null?void 0:V.source}}};var Y,Z,ee;I.parameters={...I.parameters,docs:{...(Y=I.parameters)==null?void 0:Y.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.defaultChecked || false);
  return <Switch {...args} checked={checked} onCheckedChange={newChecked => {
    setChecked(newChecked);
    args.onCheckedChange?.(newChecked);
  }} />;
}`,...(ee=(Z=I.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var te,se,ae;B.parameters={...B.parameters,docs:{...(te=B.parameters)==null?void 0:te.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.defaultChecked || false);
  return <Switch {...args} checked={checked} onCheckedChange={newChecked => {
    setChecked(newChecked);
    args.onCheckedChange?.(newChecked);
  }} />;
}`,...(ae=(se=B.parameters)==null?void 0:se.docs)==null?void 0:ae.source}}};var ce,ne,de;N.parameters={...N.parameters,docs:{...(ce=N.parameters)==null?void 0:ce.docs,source:{originalSource:`() => {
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
}`,...(de=(ne=N.parameters)==null?void 0:ne.docs)==null?void 0:de.source}}};var re,ie,oe;y.parameters={...y.parameters,docs:{...(re=y.parameters)==null?void 0:re.docs,source:{originalSource:`() => {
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
}`,...(oe=(ie=y.parameters)==null?void 0:ie.docs)==null?void 0:oe.source}}};const Ae=["Default","WithLabel","Checked","Disabled","DisabledChecked","AllStates","ControlledExample"];export{N as AllStates,P as Checked,y as ControlledExample,M as Default,I as Disabled,B as DisabledChecked,j as WithLabel,Ae as __namedExportsOrder,De as default};
