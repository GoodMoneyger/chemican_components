import{r as G,k as De,j as e,P as $,h as Oe,i as F,f as _e,e as o,c as S,b as H}from"./iframe-BpYyx4Kf.js";import{u as ke,S as We}from"./ScrollEdgeShadows-D99B7WNC.js";import{a as Le,b as Pe,c as Fe,D as X}from"./DropdownMenu-CY8UBVSO.js";import{I as Ge}from"./IconDotsVertical-BD_QRCfE.js";import{c as je,R as $e,a as He}from"./index-D4dwXSJO.js";import{u as Ke}from"./index-Bxmt0mw3.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CiQIoMe7.js";import"./Combination-BSpz9gkd.js";import"./aria-hidden-eg3tvo30.js";import"./createReactComponent-BWjIRm9c.js";import"./index-T_rQwJno.js";var qe=Object.defineProperty,V=(r,t)=>qe(r,"name",{value:t,configurable:!0}),ye={Automatic:"automatic",Manual:"manual"},K="Tabs",[Je,Ta]=_e(K,[je]),Se=je(),[Qe,Re]=Je(K),Ue=G.forwardRef(V(function(t,n){const{__scopeTabs:c,value:l,onValueChange:b,defaultValue:m,orientation:i="horizontal",dir:T,activationMode:y=ye.Automatic,...w}=t,h=Ke(T),[d,_]=De({prop:l,onChange:b,defaultProp:m??"",caller:K});return e.jsx(Qe,{scope:c,baseId:Oe(),value:d,onValueChange:_,orientation:i,dir:h,activationMode:y,children:e.jsx($.div,{dir:h,"data-orientation":i,...w,ref:n})})},"Tabs")),Xe="TabsList",Ye=G.forwardRef(V(function(t,n){const{__scopeTabs:c,loop:l=!0,...b}=t,m=Re(Xe,c),i=Se(c);return e.jsx($e,{asChild:!0,...i,orientation:m.orientation,dir:m.dir,loop:l,children:e.jsx($.div,{role:"tablist","aria-orientation":m.orientation,...b,ref:n})})},"TabsList")),Ze="TabsTrigger",ea=G.forwardRef(V(function(t,n){const{__scopeTabs:c,value:l,disabled:b=!1,...m}=t,i=Re(Ze,c),T=Se(c),y=Ve(i.baseId,l),w=Ce(i.baseId,l),h=l===i.value;return e.jsx(He,{asChild:!0,...T,focusable:!b,active:h,children:e.jsx($.button,{type:"button",role:"tab","aria-selected":h,"aria-controls":w,"data-state":h?"active":"inactive","data-disabled":b?"":void 0,disabled:b,id:y,...m,ref:n,onMouseDown:F(t.onMouseDown,d=>{!b&&d.button===0&&d.ctrlKey===!1?(d.currentTarget.focus(),i.onValueChange(l)):d.preventDefault()}),onKeyDown:F(t.onKeyDown,d=>{b||d.target!==d.currentTarget||[" ","Enter"].includes(d.key)&&i.onValueChange(l)}),onFocus:F(t.onFocus,()=>{const d=i.activationMode!==ye.Manual;!h&&!b&&d&&i.onValueChange(l)})})})},"TabsTrigger"));function Ve(r,t){return`${r}-trigger-${t}`}V(Ve,"makeTriggerId");function Ce(r,t){return`${r}-content-${t}`}V(Ce,"makeContentId");const aa=H("inline-flex",{variants:{size:{normal:"h-12 max-md:h-10",small:"h-10"}},defaultVariants:{size:"normal"}}),ta=H(`text-body-primary border-divider-default data-[state=active]:font-bold
  disabled:text-interactive-disabled after:left-0 after:h-0
  disabled:hover:after:h-0 hover:after:bg-shape-interactive-primary-default
  data-[state=active]:text-interactive-primary-default
  data-[state=active]:after:bg-shape-interactive-primary-selected relative
  inline-flex cursor-pointer items-center justify-center border-b leading-[100%]
  tracking-[0] whitespace-nowrap transition-colors after:absolute
  after:bottom-[-1px] after:w-full after:transition-all after:content-['']
  hover:after:h-[2px] disabled:cursor-not-allowed
  data-[state=active]:after:h-[2px]`,{variants:{size:{normal:"p-md h-12 text-lg max-md:p-sm max-md:h-9.5 max-md:text-md",small:"p-sm h-9.5 text-md"}},defaultVariants:{size:"normal"}}),ra=H(`text-body-primary border-divider-default hover:text-interactive-primary-hover
  relative inline-flex cursor-pointer items-center justify-center border-b
  leading-[100%] tracking-[0] whitespace-nowrap transition-colors`,{variants:{size:{normal:"p-md h-12 text-lg max-md:p-sm max-md:h-9.5 max-md:text-md",small:"p-sm h-9.5 text-md"}},defaultVariants:{size:"normal"}});function sa(){const[r,t]=o.useState(()=>typeof window<"u"&&window.matchMedia("(pointer: fine)").matches);return o.useEffect(()=>{const n=window.matchMedia("(pointer: fine)"),c=()=>t(n.matches);return n.addEventListener("change",c),()=>n.removeEventListener("change",c)},[]),r}function na(r){const t=[];return o.Children.forEach(r,n=>{o.isValidElement(n)&&n.type===a&&t.push(n)}),t}const f=o.forwardRef(({className:r,size:t,children:n,moreLabel:c,...l},b)=>{const m=t??"normal",i=sa(),T=o.useRef(null),y=o.useRef(null),w=o.useRef(new Map),h=o.useRef(new Map),{hasOverflow:d,startShadow:_,endShadow:Me}=ke(T),g=o.useMemo(()=>na(n),[n]),[q,k]=o.useState(g.length),[J,W]=o.useState(!1),L=o.useCallback(()=>{if(!i){k(g.length),W(!0);return}const s=T.current;if(!s)return;w.current.forEach((R,z)=>{const U=R.offsetWidth;U>0&&h.current.set(z,U)});const u=s.clientWidth,v=y.current,j=v?v.offsetWidth+8:80;let p=0;for(const R of g)p+=h.current.get(R.props.value)??0;if(p<=u){k(g.length),W(!0);return}let x=0,Q=0;for(const R of g){const z=h.current.get(R.props.value)??0;if(x+z+j<=u)x+=z,Q++;else break}k(Math.max(Q,1)),W(!0)},[g,i]);o.useEffect(()=>{const s=T.current;if(!s)return;const u=new ResizeObserver(()=>{L()});return u.observe(s),L(),()=>u.disconnect()},[L]);const P=l.value??l.defaultValue,Ee=g.map(s=>s.props.value).join(`
`);o.useEffect(()=>{if(i)return;const s=T.current;if(!s)return;const u=()=>{const j=s.querySelector('[role="tab"][data-state="active"]');if(!j)return;const p=s.getBoundingClientRect(),x=j.getBoundingClientRect();x.left<p.left?s.scrollLeft+=x.left-p.left:x.right>p.right&&(s.scrollLeft+=x.right-p.right)},v=new ResizeObserver(u);return w.current.forEach(j=>v.observe(j)),()=>v.disconnect()},[P,i,Ee]);const C=g.slice(q),Ie=C.length>0,Be=C.some(s=>s.props.value===P),Ae=c??(s=>`${s} more`);return e.jsxs(Ue,{ref:b,className:S("relative w-full",r),...l,children:[e.jsxs(Ye,{ref:T,className:S(aa({size:m}),"w-full",!i&&`overflow-x-auto [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden`),role:"tablist",children:[g.map((s,u)=>o.cloneElement(s,{key:s.props.value,size:m,ref:v=>{v?w.current.set(s.props.value,v):w.current.delete(s.props.value)},className:S(s.props.className,J&&u>=q&&"hidden")})),Ie&&J&&e.jsx("div",{ref:y,className:"inline-flex shrink-0",children:e.jsxs(Le,{children:[e.jsx(Pe,{asChild:!0,children:e.jsxs("button",{type:"button",className:S(ra({size:m}),Be&&"font-bold text-interactive-primary-default"),children:[e.jsx(Ge,{size:m==="small"?16:20,className:"mr-xxs"}),Ae(C.length)]})}),e.jsx(Fe,{align:"end",size:"sm",children:C.map(s=>{const{value:u,disabled:v,asChild:j,children:p}=s.props,x=S(u===P&&"font-bold text-interactive-primary-default");return j&&o.isValidElement(p)?e.jsx(X,{disabled:v??!1,asChild:!0,className:x,children:p},u):e.jsx(X,{disabled:v??!1,onSelect:()=>{l.onValueChange&&l.onValueChange(u)},className:x,children:p},u)})})]})})]}),!i&&d&&e.jsx(We,{startShadow:_,endShadow:Me})]})});f.displayName="TabBar";const a=o.forwardRef(({className:r,size:t,...n},c)=>{const l=t??"normal";return e.jsx(ea,{ref:c,className:S(ta({size:l}),r),...n})});a.displayName="Tab";f.__docgenInfo={description:"",methods:[],displayName:"TabBar",props:{moreLabel:{required:!1,tsType:{name:"signature",type:"function",raw:"(count: number) => React.ReactNode",signature:{arguments:[{type:{name:"number"},name:"count"}],return:{name:"ReactReactNode",raw:"React.ReactNode"}}},description:'Label for the overflow "more" button. Receives the count of hidden tabs. Defaults to `(count) => \\`${count} more\\``'}},composes:["VariantProps"]};a.__docgenInfo={description:"",methods:[],displayName:"Tab",composes:["VariantProps"]};const ga={title:"Components/TabBar",component:f,parameters:{layout:"padded",radixDocs:{primitive:"Tabs",url:"https://www.radix-ui.com/primitives/docs/components/tabs"}},argTypes:{size:{control:"radio",options:["normal","small"],description:"Size variant of the tab bar"},defaultValue:{control:"text",description:"The default active tab value"},value:{control:"text",description:"The controlled active tab value"},onValueChange:{action:"tab changed",description:"Callback when tab selection changes"}},args:{size:"normal",defaultValue:"tab1"}},N={render:r=>e.jsxs(f,{...r,children:[e.jsx(a,{value:"tab1",children:"タブ1"}),e.jsx(a,{value:"tab2",children:"タブ2"}),e.jsx(a,{value:"tab3",children:"タブ3"}),e.jsx(a,{value:"tab4",children:"タブ4"}),e.jsx(a,{value:"tab5",children:"タブ5"}),e.jsx(a,{value:"tab6",children:"タブ6"}),e.jsx(a,{value:"tab7",children:"タブ7"})]})},M={args:{size:"small"},render:r=>e.jsxs(f,{...r,children:[e.jsx(a,{value:"tab1",children:"タブ1"}),e.jsx(a,{value:"tab2",children:"タブ2"}),e.jsx(a,{value:"tab3",children:"タブ3"}),e.jsx(a,{value:"tab4",children:"タブ4"}),e.jsx(a,{value:"tab5",children:"タブ5"}),e.jsx(a,{value:"tab6",children:"タブ6"}),e.jsx(a,{value:"tab7",children:"タブ7"})]})},E={render:()=>e.jsxs("div",{className:"space-y-lg",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-medium mb-md",children:"Normal Size - All States"}),e.jsxs(f,{defaultValue:"tab3",children:[e.jsx(a,{value:"tab1",children:"デフォルト"}),e.jsx(a,{value:"tab2",children:"ホバー時"}),e.jsx(a,{value:"tab3",children:"選択中"}),e.jsx(a,{value:"tab4",disabled:!0,children:"利用不可時"})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-medium mb-md",children:"Small Size - All States"}),e.jsxs(f,{size:"small",defaultValue:"tab3",children:[e.jsx(a,{value:"tab1",children:"デフォルト"}),e.jsx(a,{value:"tab2",children:"ホバー時"}),e.jsx(a,{value:"tab3",children:"選択中"}),e.jsx(a,{value:"tab4",disabled:!0,children:"利用不可時"})]})]})]})},I={render:r=>e.jsx("div",{style:{maxWidth:400},children:e.jsxs(f,{...r,children:[e.jsx(a,{value:"tab1",children:"タブ1"}),e.jsx(a,{value:"tab2",children:"タブ2"}),e.jsx(a,{value:"tab3",children:"タブ3"}),e.jsx(a,{value:"tab4",children:"タブ4"}),e.jsx(a,{value:"tab5",children:"タブ5"}),e.jsx(a,{value:"tab6",children:"タブ6"}),e.jsx(a,{value:"tab7",children:"タブ7"})]})})},oa=()=>{const[r,t]=o.useState("tab6");return e.jsx("div",{style:{maxWidth:400},children:e.jsxs(f,{value:r,onValueChange:t,children:[e.jsx(a,{value:"tab1",children:"タブ1"}),e.jsx(a,{value:"tab2",children:"タブ2"}),e.jsx(a,{value:"tab3",children:"タブ3"}),e.jsx(a,{value:"tab4",children:"タブ4"}),e.jsx(a,{value:"tab5",children:"タブ5"}),e.jsx(a,{value:"tab6",children:"タブ6"}),e.jsx(a,{value:"tab7",children:"タブ7"})]})})},B={render:()=>e.jsx(oa,{})},A={render:r=>e.jsx("div",{style:{maxWidth:400},children:e.jsxs(f,{...r,moreLabel:t=>`他${t}件`,children:[e.jsx(a,{value:"tab1",children:"タブ1"}),e.jsx(a,{value:"tab2",children:"タブ2"}),e.jsx(a,{value:"tab3",children:"タブ3"}),e.jsx(a,{value:"tab4",children:"タブ4"}),e.jsx(a,{value:"tab5",children:"タブ5"}),e.jsx(a,{value:"tab6",children:"タブ6"}),e.jsx(a,{value:"tab7",children:"タブ7"})]})})},ze=({initialValue:r="profile"})=>{const[t,n]=o.useState(r);return e.jsxs(f,{value:t,onValueChange:n,children:[e.jsx(a,{value:"profile",children:"プロフィール"}),e.jsx(a,{value:"email",children:"メール配信設定"}),e.jsx(a,{value:"two-factor",children:"二要素認証設定"}),e.jsx(a,{value:"language",children:"言語設定"}),e.jsx(a,{value:"notifications",children:"通知設定"})]})},Ne=()=>{const r=window.matchMedia;return window.matchMedia=t=>r.call(window,t==="(pointer: fine)"?"not all":t),()=>{window.matchMedia=r}},D={render:()=>e.jsx(ze,{}),beforeEach:Ne,globals:{viewport:{value:"mobile",isRotated:!1}},parameters:{docs:{story:{inline:!1,height:"120px"},description:{story:'The normal size at 375px, as on a phone: 14px labels and 38px tabs. The bar scrolls sideways without a scrollbar and shades the edge that hides more tabs. The story reports no fine pointer, so it scrolls even with a mouse; on a real desktop the bar collapses into the "more" dropdown instead.'}}}},O={render:()=>e.jsx(ze,{initialValue:"notifications"}),beforeEach:Ne,globals:{viewport:{value:"mobile",isRotated:!1}},parameters:{docs:{story:{inline:!1,height:"120px"},description:{story:"Opened with the last tab selected, as from a deep link. The bar starts scrolled so the selected tab is in view."}}}};var Y,Z,ee;N.parameters={...N.parameters,docs:{...(Y=N.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: args => <TabBar {...args}>
      <Tab value="tab1">タブ1</Tab>
      <Tab value="tab2">タブ2</Tab>
      <Tab value="tab3">タブ3</Tab>
      <Tab value="tab4">タブ4</Tab>
      <Tab value="tab5">タブ5</Tab>
      <Tab value="tab6">タブ6</Tab>
      <Tab value="tab7">タブ7</Tab>
    </TabBar>
}`,...(ee=(Z=N.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,te,re;M.parameters={...M.parameters,docs:{...(ae=M.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    size: 'small'
  },
  render: args => <TabBar {...args}>
      <Tab value="tab1">タブ1</Tab>
      <Tab value="tab2">タブ2</Tab>
      <Tab value="tab3">タブ3</Tab>
      <Tab value="tab4">タブ4</Tab>
      <Tab value="tab5">タブ5</Tab>
      <Tab value="tab6">タブ6</Tab>
      <Tab value="tab7">タブ7</Tab>
    </TabBar>
}`,...(re=(te=M.parameters)==null?void 0:te.docs)==null?void 0:re.source}}};var se,ne,oe;E.parameters={...E.parameters,docs:{...(se=E.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => <div className="space-y-lg">
      {/* Normal size - all states */}
      <div>
        <h3 className="text-lg font-medium mb-md">Normal Size - All States</h3>
        <TabBar defaultValue="tab3">
          <Tab value="tab1">デフォルト</Tab>
          <Tab value="tab2">ホバー時</Tab>
          <Tab value="tab3">選択中</Tab>
          <Tab value="tab4" disabled>
            利用不可時
          </Tab>
        </TabBar>
      </div>

      {/* Small size - all states */}
      <div>
        <h3 className="text-lg font-medium mb-md">Small Size - All States</h3>
        <TabBar size="small" defaultValue="tab3">
          <Tab value="tab1">デフォルト</Tab>
          <Tab value="tab2">ホバー時</Tab>
          <Tab value="tab3">選択中</Tab>
          <Tab value="tab4" disabled>
            利用不可時
          </Tab>
        </TabBar>
      </div>
    </div>
}`,...(oe=(ne=E.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};var ie,le,ce;I.parameters={...I.parameters,docs:{...(ie=I.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: args => <div style={{
    maxWidth: 400
  }}>
      <TabBar {...args}>
        <Tab value="tab1">タブ1</Tab>
        <Tab value="tab2">タブ2</Tab>
        <Tab value="tab3">タブ3</Tab>
        <Tab value="tab4">タブ4</Tab>
        <Tab value="tab5">タブ5</Tab>
        <Tab value="tab6">タブ6</Tab>
        <Tab value="tab7">タブ7</Tab>
      </TabBar>
    </div>
}`,...(ce=(le=I.parameters)==null?void 0:le.docs)==null?void 0:ce.source}}};var de,ue,be;B.parameters={...B.parameters,docs:{...(de=B.parameters)==null?void 0:de.docs,source:{originalSource:`{
  render: () => <OverflowWithActiveInDropdownRender />
}`,...(be=(ue=B.parameters)==null?void 0:ue.docs)==null?void 0:be.source}}};var me,he,ve;A.parameters={...A.parameters,docs:{...(me=A.parameters)==null?void 0:me.docs,source:{originalSource:`{
  render: args => <div style={{
    maxWidth: 400
  }}>
      <TabBar {...args} moreLabel={count => \`他\${count}件\`}>
        <Tab value="tab1">タブ1</Tab>
        <Tab value="tab2">タブ2</Tab>
        <Tab value="tab3">タブ3</Tab>
        <Tab value="tab4">タブ4</Tab>
        <Tab value="tab5">タブ5</Tab>
        <Tab value="tab6">タブ6</Tab>
        <Tab value="tab7">タブ7</Tab>
      </TabBar>
    </div>
}`,...(ve=(he=A.parameters)==null?void 0:he.docs)==null?void 0:ve.source}}};var pe,fe,xe;D.parameters={...D.parameters,docs:{...(pe=D.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: () => <MobileRender />,
  beforeEach: withoutFinePointer,
  globals: {
    viewport: {
      value: 'mobile',
      isRotated: false
    }
  },
  parameters: {
    docs: {
      // Its own iframe keeps the pointer override away from the other stories.
      story: {
        inline: false,
        height: '120px'
      },
      description: {
        story: 'The normal size at 375px, as on a phone: 14px labels and 38px tabs. The bar scrolls sideways without a scrollbar and shades the edge that hides more tabs. The story reports no fine pointer, so it scrolls even with a mouse; on a real desktop the bar collapses into the "more" dropdown instead.'
      }
    }
  }
}`,...(xe=(fe=D.parameters)==null?void 0:fe.docs)==null?void 0:xe.source}}};var Te,ge,we;O.parameters={...O.parameters,docs:{...(Te=O.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  render: () => <MobileRender initialValue="notifications" />,
  beforeEach: withoutFinePointer,
  globals: {
    viewport: {
      value: 'mobile',
      isRotated: false
    }
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: '120px'
      },
      description: {
        story: 'Opened with the last tab selected, as from a deep link. The bar starts scrolled so the selected tab is in view.'
      }
    }
  }
}`,...(we=(ge=O.parameters)==null?void 0:ge.docs)==null?void 0:we.source}}};const wa=["Default","Small","AllStates","Overflow","OverflowWithActiveInDropdown","OverflowCustomLabel","Mobile","MobileActiveTabOutOfView"];export{E as AllStates,N as Default,D as Mobile,O as MobileActiveTabOutOfView,I as Overflow,A as OverflowCustomLabel,B as OverflowWithActiveInDropdown,M as Small,wa as __namedExportsOrder,ga as default};
