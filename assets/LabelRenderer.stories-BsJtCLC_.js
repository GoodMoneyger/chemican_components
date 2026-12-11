import{j as s,r as m}from"./iframe-C2Mrwn2W.js";import{a as H,b as _,k as F,c as P,L as u}from"./LabelRenderer-C32F6dDS.js";import"./preload-helper-Dp1pzeXC.js";const p=H,A=P,W=e=>{const[a,t]=m.useState({}),r=Object.entries(a).filter(([,o])=>!o.fits);return s.jsxs("div",{className:"gap-md flex flex-col",children:[s.jsx("div",{style:{boxShadow:"0 0 0 1px #ccc",width:"fit-content"},children:s.jsx(u,{...e,onLayout:t})}),s.jsx("p",{className:"text-md",children:r.length?`Does not fit: ${r.map(([o,C])=>`${o} (${C.fontSizePt}pt)`).join(", ")}`:"All text fits."})]})},D={title:"Label/LabelRenderer",component:u,render:e=>s.jsx(W,{...e}),parameters:{layout:"padded"}},l={args:{template:p,values:_.values}},c={args:{template:A,values:F.values,scale:.5}},n={args:{template:A,values:{...F.values,product_name:{text:"コータミン　８６Ｐ　コンク　業務用　高濃度タイプ　１８ｋｇ",origin:"sds"}},scale:.5}},d={args:{template:p,values:{}}},$={ai:"#8a5cf6",manual:"#1d8b80",per_print:"#b4598a",sds:"#5d87ff",rule:"#5d87ff",company:"#6b7f99",fixed:"#7d8a86"},G=e=>Object.fromEntries(e.fields.map((a,t)=>[a.key,{marker:t+1,color:$[a.source.type],label:a.label,status:a.key==="amount"?"required":a.source.type==="ai"?"todo":"ok"}])),K=e=>{const[a,t]=m.useState("handling"),[r,o]=m.useState(null);return s.jsxs("div",{className:"gap-md flex flex-col",children:[s.jsx("div",{style:{boxShadow:"0 0 0 1px #ccc",width:"fit-content"},children:s.jsx(u,{...e,fieldStates:G(e.template),selectedField:a,hoveredField:r,onFieldClick:t,onFieldHover:o})}),s.jsxs("p",{className:"text-md",children:["Selected: ",a??"none"," · Hovered: ",r??"none"]})]})},i={args:{template:p,values:{..._.values,amount:{origin:"manual"}},scale:1.5},render:e=>s.jsx(K,{...e})};var g,x,v;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    template: a6,
    values: (a6Values as LabelValues).values
  }
}`,...(v=(x=l.parameters)==null?void 0:x.docs)==null?void 0:v.source}}};var h,S,b;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    template: kao,
    values: (kaoValues as LabelValues).values,
    scale: 0.5
  }
}`,...(b=(S=c.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var f,L,j,k,y;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    template: kao,
    values: {
      ...(kaoValues as LabelValues).values,
      product_name: {
        text: 'コータミン　８６Ｐ　コンク　業務用　高濃度タイプ　１８ｋｇ',
        origin: 'sds'
      }
    },
    scale: 0.5
  }
}`,...(j=(L=n.parameters)==null?void 0:L.docs)==null?void 0:j.source},description:{story:"A product name much longer than the sample: the text grows into its max box, then shrinks.",...(y=(k=n.parameters)==null?void 0:k.docs)==null?void 0:y.description}}};var E,V,w;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    template: a6,
    values: {}
  }
}`,...(w=(V=d.parameters)==null?void 0:V.docs)==null?void 0:w.source}}};var N,O,R;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    template: a6,
    values: {
      ...(a6Values as LabelValues).values,
      amount: {
        origin: 'manual'
      }
    },
    scale: 1.5
  },
  render: args => <EditorStates {...args} />
}`,...(R=(O=i.parameters)==null?void 0:O.docs)==null?void 0:R.source}}};const U=["GhsLabelA6","KaoShippingLabel","LongProductName","Empty","WithEditorStates"];export{d as Empty,l as GhsLabelA6,c as KaoShippingLabel,n as LongProductName,i as WithEditorStates,U as __namedExportsOrder,D as default};
