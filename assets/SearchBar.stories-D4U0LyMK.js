import{r as u,e as V,j as e,c as b,T as Re,b as Se}from"./iframe-C2a464B0.js";import{B as H}from"./Button-C3J3yXzk.js";import{T as Te}from"./Tag-Kez0x5FL.js";import{u as Be}from"./useCompositionGuard-Do3_qin6.js";import{I as _e}from"./IconSearch-a8EWjyPV.js";import{I as ze}from"./IconX-CZ5ovND6.js";import{c as qe}from"./createReactComponent-DlNjkSRy.js";import{I as Ae}from"./IconDownload-DEHKkMfd.js";import"./preload-helper-Dp1pzeXC.js";import"./ProgressIndicator-C2pK-Hiu.js";import"./tokens-ClON5slf.js";/**
 * @license @tabler/icons-react v3.35.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=[["path",{d:"M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227z",key:"svg-0"}]],Fe=qe("outline","filter","Filter",Le);function Oe(){const s=u.useRef(null),[l,o]=u.useState(!1);return u.useEffect(()=>{const i=s.current;if(!i)return;const n=()=>o(i.scrollWidth>i.clientWidth);n();const a=new ResizeObserver(n);return a.observe(i),()=>a.disconnect()},[]),{ref:s,isTruncated:l}}const He=Se(`rounded-sm bg-surface-primary border-interactive-default
  hover:border-interactive-hover focus-within:border-interactive-hover
  focus-within:ring-interactive-focused flex w-auto overflow-hidden border
  transition-all focus-within:ring-4`,{variants:{size:{sm:"min-h-8 text-sm",md:"min-h-10 text-md",lg:"min-h-12 text-md"},state:{default:"",filled:"",disabled:`!border-interactive-default bg-input-disabled
        text-body-disabled pointer-events-none cursor-not-allowed`}},defaultVariants:{size:"md",state:"default"}}),Pe="gap-xxs px-sm py-xxs disabled:bg-input-disabled flex min-h-full min-w-0 flex-1 items-center",We=`rounded-l-sm gap-1 disabled:bg-input-disabled flex min-h-full min-w-0 flex-1 flex-row
  flex-wrap items-center justify-start`,$e=`min-w-24 min-h-5.5 text-md text-body-primary disabled:bg-input-disabled
  disabled:text-body-disabled placeholder:text-body-disabled flex-1
  bg-transparent leading-[100%] tracking-[0%] outline-none
  focus:placeholder-transparent disabled:cursor-not-allowed h-full`,Me=Se(`bg-shape-accent-gray-pale px-sm text-md text-shape-primary
  border-l-interactive-default hover:bg-interactive-neutral-hover
  hover:text-interactive-primary-hover focus:bg-shape-accent-gray-pale
  focus:text-interactive-primary-hover
  group-hover/wrapper:bg-shape-accent-gray-pale
  disabled:bg-shape-accent-gray-pale disabled:text-body-disabled
  disabled:hover:bg-shape-accent-gray-pale disabled:hover:text-body-disabled
  focus:ring-interactive-focused
  group-focus-within:border-l-interactive-primary-default cursor-pointer
  items-center justify-center border-l text-center focus:ring-4
  focus:outline-none disabled:cursor-not-allowed`,{variants:{size:{sm:"text-sm",md:"text-md",lg:"text-md"}},defaultVariants:{size:"md"}}),Ue="gap-xs text-sm text-body-inverse flex-row",Ge=({keyword:s,size:l,disabled:o,onRemove:i,removeAriaLabel:n})=>{const{ref:a,isTruncated:K}=Oe(),[m,v]=V.useState(!1);return e.jsx("span",{className:"min-w-0 flex max-w-full",onMouseDown:f=>f.preventDefault(),children:e.jsx(Te,{variant:"secondary",size:l,disabled:o,onRemove:i,removeAriaLabel:n,children:e.jsx(Re,{content:s,open:m,onOpenChange:f=>v(f&&K),children:e.jsx("span",{ref:a,className:"block h-full truncate",children:s})})})})},j=V.forwardRef(({size:s="md",state:l,value:o="",className:i,onChange:n,onSearch:a,placeholder:K,disabled:m,supportText:v,searchButtonText:f="検索",searchOnKeywordAdd:T=!1,initialKeywords:Ne,removeKeywordAriaLabel:je="Remove keyword",hideKeywords:k=!1,splitPastedText:A,onPaste:z,...x},Ke)=>{const d=m||l==="disabled",[c,y]=V.useState(Ne??[]),[ke,L]=V.useState(!1);let p;typeof l=="string"?p=l:d?p="disabled":c.length>0?p="filled":p="default";const F=V.useRef(p),{compositionHandlers:O,guardKeyHandler:Ce}=Be();u.useEffect(()=>{F.current==="filled"&&p!=="filled"&&y([]),F.current=p},[p]);const Ve=t=>{d||n&&n(t)},De=t=>{if(!d){if(t.key==="Enter"&&o.trim()){const r=[...c,o.trim()];if(y(r),n){const C={...t,target:{value:""}};n(C)}T&&a&&a(r),t.preventDefault()}if((t.key==="Backspace"||t.key==="Delete")&&!o&&c.length>0&&!k){const r=c.slice(0,-1);y(r),T&&a&&a(r),t.preventDefault()}}},Ee=t=>{if(z==null||z(t),d||!A||t.defaultPrevented)return;const r=A(t.clipboardData.getData("text")).map(q=>q.trim()).filter(Boolean);if(r.length<=1)return;t.preventDefault();const C=[...c,...r];y(C),T&&a&&a(C)},Ie=t=>{if(d)return;const r=c.filter((C,q)=>q!==t);y(r),T&&a&&a(r)};return e.jsxs("div",{className:b("group relative flex flex-col",d?"pointer-events-none":"",i),"aria-disabled":d?"true":void 0,children:[e.jsxs("div",{className:b(He({size:s,state:p}),"group/wrapper"),children:[e.jsxs("div",{className:b(Pe),children:[e.jsx("span",{className:`text-shape-primary
                disabled:text-shape-interactive-disabled flex items-center`,children:e.jsx(_e,{size:20})}),e.jsxs("div",{className:b(We),children:[!k&&c.map((t,r)=>e.jsx(Ge,{keyword:t,size:s==="sm"?"sm":"md",disabled:d,onRemove:()=>Ie(r),removeAriaLabel:je},`${r}-${t}`)),e.jsx("input",{ref:Ke,className:b($e),type:"text",value:o,onChange:Ve,onKeyDown:Ce(De),onPaste:Ee,onCompositionStart:O.onCompositionStart,onCompositionEnd:O.onCompositionEnd,onFocus:t=>{var r;L(!0),(r=x.onFocus)==null||r.call(x,t)},onBlur:t=>{var r;L(!1),(r=x.onBlur)==null||r.call(x,t)},placeholder:!k&&(p==="filled"||c.length>0)?"":K,disabled:d,...x})]}),(o||c.length>0&&!k)&&!d&&e.jsx("button",{type:"button","aria-label":"Clear",className:"text-shape-primary cursor-pointer",onClick:()=>{n&&n({target:{value:""}}),!k&&(a==null||a([]),y([]))},tabIndex:-1,children:e.jsx(ze,{size:20})})]}),e.jsx("button",{type:"button",className:b(Me({size:s})),onClick:()=>{let t=c;o.trim()&&(t=[...c,o.trim()],y(t),n&&n({target:{value:""}})),a==null||a(t)},disabled:d,children:f})]}),v&&e.jsx("div",{className:b(Ue,`z-tooltip bg-surface-tooltip-neutral rounded-sm px-xs py-xxs
              leading-tight left-0 mt-xxs absolute top-full`,ke?"flex":"hidden"),children:v})]})});j.displayName="SearchBar";j.__docgenInfo={description:"",methods:[],displayName:"SearchBar",props:{value:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}},classname:{required:!1,tsType:{name:"string"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: React.ChangeEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ReactChangeEvent",raw:"React.ChangeEvent<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},name:"e"}],return:{name:"void"}}},description:""},onSearch:{required:!1,tsType:{name:"signature",type:"function",raw:"(keywords: string[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"string"}],raw:"string[]"},name:"keywords"}],return:{name:"void"}}},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},state:{required:!1,tsType:{name:"union",raw:"'default' | 'filled' | 'disabled'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'filled'"},{name:"literal",value:"'disabled'"}]},description:""},supportText:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},searchButtonText:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"",defaultValue:{value:"'検索'",computed:!1}},searchOnKeywordAdd:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},initialKeywords:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},removeKeywordAriaLabel:{required:!1,tsType:{name:"string"},description:"Accessible name of each keyword's remove button.",defaultValue:{value:"'Remove keyword'",computed:!1}},hideKeywords:{required:!1,tsType:{name:"boolean"},description:`Leaves the keywords out of the bar, for pages that list them elsewhere.
The bar then only holds the text being typed.`,defaultValue:{value:"false",computed:!1}},splitPastedText:{required:!1,tsType:{name:"signature",type:"function",raw:"(text: string) => string[]",signature:{arguments:[{type:{name:"string"},name:"text"}],return:{name:"Array",elements:[{name:"string"}],raw:"string[]"}}},description:`Splits pasted text into keywords. When it returns more than one, they are
added as keywords instead of being pasted into the input.`}},composes:["Omit","VariantProps"]};const it={title:"Components/SearchBar",component:j,parameters:{docs:{description:{component:"A search input component with keyword chip functionality and natural hover/focus states using Tailwind CSS."}}},argTypes:{size:{control:{type:"select"},options:["sm","md","lg"]},placeholder:{control:{type:"text"}},state:{control:{type:"radio"},options:["default","filled","disabled"]},value:{table:{disable:!0}},onChange:{table:{disable:!0}},onSearch:{table:{disable:!0}},searchButtonText:{table:{disable:!0}},disabled:{table:{disable:!0}}}},S=s=>{const[l,o]=u.useState("");return e.jsx(j,{...s,value:l,onChange:i=>o(i.target.value),onSearch:()=>alert("Search: "+l),state:s.state})},g={placeholder:"SDS ID/SDSファイル名/製品名/化学物質名/CAS番号/法令名/細則名",supportText:"Enterキーを押して、キーワードを確定してください。キーワードは複数入力することができます。",size:"md",state:"default"},D=S.bind({});D.args=g;const E=S.bind({});E.args={...g,size:"sm"};const I=S.bind({});I.args={...g,size:"lg"};const R=S.bind({});R.args={...g,state:"filled"};const B=S.bind({});B.args={...g,state:"disabled"};const _=S.bind({});_.args={...g,initialKeywords:["SDS ID","化学物質名"]};const Xe="1IK_COPPER SELENIDE (CU2SE)_SDS-US_English.pdf_ filename_=UTF-8_1IK_COPPER_20SELENIDE_20_28CU2SE_29_SDS-US_English_20405-64-5.pdf",h=s=>{const[l,o]=u.useState(""),[i,n]=u.useState(s.initialKeywords??[]);return e.jsxs("div",{className:"gap-md flex flex-col",children:[e.jsxs("div",{className:`bg-surface-secondary px-xxl h-19 flex w-full items-center
          justify-between`,children:[e.jsxs("div",{className:"gap-2 flex items-center",children:[e.jsx(j,{...s,className:"w-112",value:l,onChange:a=>o(a.target.value),onSearch:n,searchOnKeywordAdd:!0}),e.jsx(H,{intent:"secondary",size:"sm",className:"min-w-20",icon:e.jsx(Fe,{size:20}),children:"フィルター"})]}),e.jsx(H,{intent:"primary",size:"sm",icon:e.jsx(Ae,{size:20}),children:"エクスポート"})]}),e.jsxs("p",{className:"text-body-primary px-xxl text-sm",children:["Searched: ",i.join(" / ")||"(none)"]})]})};h.args={size:"md",placeholder:"SDSを検索（CAS番号・法令名・化学物質名など）",supportText:"Enterキーを押して、キーワードを確定してください。キーワードは複数入力することができます。SDS ID/SDSファイル名/製品名/製造者名/化学物質名/CAS番号/法令名/細則名から検索ができます。",searchButtonText:"検索",initialKeywords:[Xe,"20405-64-5"]};h.parameters={layout:"fullscreen"};const w=s=>{const[l,o]=u.useState(""),[i,n]=u.useState(s.initialKeywords??[]),[a,K]=u.useState(0);return e.jsxs("div",{className:"gap-md p-md flex flex-col",children:[u.createElement(j,{...s,key:a,initialKeywords:i,value:l,onChange:m=>o(m.target.value),onSearch:n,searchOnKeywordAdd:!0}),i.length>0&&e.jsxs("div",{className:"gap-xxs flex flex-col items-start",children:[e.jsx("p",{className:"text-body-secondary text-sm",children:"キーワード"}),e.jsx("div",{className:"gap-1 flex flex-wrap",children:i.map((m,v)=>e.jsx(Te,{size:"sm",onRemove:()=>{n(i.filter((f,T)=>T!==v)),K(f=>f+1)},children:m},`${v}-${m}`))})]})]})};w.args={...g,hideKeywords:!0,initialKeywords:["アセトン","67-64-1"]};const N=S.bind({});N.args={...g,splitPastedText:s=>s.split(/[\r\n\t]+/)};h.__docgenInfo={description:`A keyword longer than the bar, such as a pasted file name, truncates with
the full text in a tooltip. Laid out like a list page toolbar, where the
bar has a fixed width next to other actions.`,methods:[],displayName:"LongKeyword"};w.__docgenInfo={description:"The keywords leave the bar, so the page can list them with its other\nsearch conditions. Removing one there remounts the bar with the new\n`initialKeywords`.",methods:[],displayName:"HideKeywords"};var P,W,$;D.parameters={...D.parameters,docs:{...(P=D.parameters)==null?void 0:P.docs,source:{originalSource:`args => {
  const [value, setValue] = useState('');
  return <SearchBar {...args} value={value} onChange={e => setValue(e.target.value)} onSearch={() => alert('Search: ' + value)} state={args.state} // <-- pass state prop
  />;
}`,...($=(W=D.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};var M,U,G;E.parameters={...E.parameters,docs:{...(M=E.parameters)==null?void 0:M.docs,source:{originalSource:`args => {
  const [value, setValue] = useState('');
  return <SearchBar {...args} value={value} onChange={e => setValue(e.target.value)} onSearch={() => alert('Search: ' + value)} state={args.state} // <-- pass state prop
  />;
}`,...(G=(U=E.parameters)==null?void 0:U.docs)==null?void 0:G.source}}};var X,J,Q;I.parameters={...I.parameters,docs:{...(X=I.parameters)==null?void 0:X.docs,source:{originalSource:`args => {
  const [value, setValue] = useState('');
  return <SearchBar {...args} value={value} onChange={e => setValue(e.target.value)} onSearch={() => alert('Search: ' + value)} state={args.state} // <-- pass state prop
  />;
}`,...(Q=(J=I.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var Y,Z,ee;R.parameters={...R.parameters,docs:{...(Y=R.parameters)==null?void 0:Y.docs,source:{originalSource:`args => {
  const [value, setValue] = useState('');
  return <SearchBar {...args} value={value} onChange={e => setValue(e.target.value)} onSearch={() => alert('Search: ' + value)} state={args.state} // <-- pass state prop
  />;
}`,...(ee=(Z=R.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var te,ae,se;B.parameters={...B.parameters,docs:{...(te=B.parameters)==null?void 0:te.docs,source:{originalSource:`args => {
  const [value, setValue] = useState('');
  return <SearchBar {...args} value={value} onChange={e => setValue(e.target.value)} onSearch={() => alert('Search: ' + value)} state={args.state} // <-- pass state prop
  />;
}`,...(se=(ae=B.parameters)==null?void 0:ae.docs)==null?void 0:se.source}}};var re,ne,oe;_.parameters={..._.parameters,docs:{...(re=_.parameters)==null?void 0:re.docs,source:{originalSource:`args => {
  const [value, setValue] = useState('');
  return <SearchBar {...args} value={value} onChange={e => setValue(e.target.value)} onSearch={() => alert('Search: ' + value)} state={args.state} // <-- pass state prop
  />;
}`,...(oe=(ne=_.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};var ie,le,de,ce,ue;h.parameters={...h.parameters,docs:{...(ie=h.parameters)==null?void 0:ie.docs,source:{originalSource:`args => {
  const [value, setValue] = useState('');
  const [searched, setSearched] = useState<string[]>(args.initialKeywords ?? []);
  return <div className="gap-md flex flex-col">
      <div className="bg-surface-secondary px-xxl h-19 flex w-full items-center
          justify-between">
        <div className="gap-2 flex items-center">
          <SearchBar {...args} className="w-112" value={value} onChange={e => setValue(e.target.value)} onSearch={setSearched} searchOnKeywordAdd />
          <Button intent="secondary" size="sm" className="min-w-20" icon={<IconFilter size={20} />}>
            フィルター
          </Button>
        </div>
        <Button intent="primary" size="sm" icon={<IconDownload size={20} />}>
          エクスポート
        </Button>
      </div>
      <p className="text-body-primary px-xxl text-sm">
        Searched: {searched.join(' / ') || '(none)'}
      </p>
    </div>;
}`,...(de=(le=h.parameters)==null?void 0:le.docs)==null?void 0:de.source},description:{story:`A keyword longer than the bar, such as a pasted file name, truncates with
the full text in a tooltip. Laid out like a list page toolbar, where the
bar has a fixed width next to other actions.`,...(ue=(ce=h.parameters)==null?void 0:ce.docs)==null?void 0:ue.description}}};var pe,me,fe,he,ge;w.parameters={...w.parameters,docs:{...(pe=w.parameters)==null?void 0:pe.docs,source:{originalSource:`args => {
  const [value, setValue] = useState('');
  const [keywords, setKeywords] = useState<string[]>(args.initialKeywords ?? []);
  const [version, setVersion] = useState(0);
  return <div className="gap-md p-md flex flex-col">
      <SearchBar {...args} key={version} initialKeywords={keywords} value={value} onChange={e => setValue(e.target.value)} onSearch={setKeywords} searchOnKeywordAdd />
      {keywords.length > 0 && <div className="gap-xxs flex flex-col items-start">
          <p className="text-body-secondary text-sm">キーワード</p>
          <div className="gap-1 flex flex-wrap">
            {keywords.map((keyword, idx) => <Tag key={\`\${idx}-\${keyword}\`} size="sm" onRemove={() => {
          setKeywords(keywords.filter((_, i) => i !== idx));
          setVersion(v => v + 1);
        }}>
                {keyword}
              </Tag>)}
          </div>
        </div>}
    </div>;
}`,...(fe=(me=w.parameters)==null?void 0:me.docs)==null?void 0:fe.source},description:{story:"The keywords leave the bar, so the page can list them with its other\nsearch conditions. Removing one there remounts the bar with the new\n`initialKeywords`.",...(ge=(he=w.parameters)==null?void 0:he.docs)==null?void 0:ge.description}}};var ve,xe,ye,be,we;N.parameters={...N.parameters,docs:{...(ve=N.parameters)==null?void 0:ve.docs,source:{originalSource:`args => {
  const [value, setValue] = useState('');
  return <SearchBar {...args} value={value} onChange={e => setValue(e.target.value)} onSearch={() => alert('Search: ' + value)} state={args.state} // <-- pass state prop
  />;
}`,...(ye=(xe=N.parameters)==null?void 0:xe.docs)==null?void 0:ye.source},description:{story:"Pasting lines or tab-separated cells (as copied from a spreadsheet) adds\neach one as a keyword. Commas are kept, so `1,2-ジクロロエタン` stays whole.",...(we=(be=N.parameters)==null?void 0:be.docs)==null?void 0:we.description}}};const lt=["Default","Small","Large","Filled","Disabled","WithInitialKeywords","LongKeyword","HideKeywords","SplitPastedText"];export{D as Default,B as Disabled,R as Filled,w as HideKeywords,I as Large,h as LongKeyword,E as Small,N as SplitPastedText,_ as WithInitialKeywords,lt as __namedExportsOrder,it as default};
