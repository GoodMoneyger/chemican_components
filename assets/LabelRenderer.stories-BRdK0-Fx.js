import{j as a,r as N}from"./iframe-K9DHCbX0.js";import{a as R,b as _,k,c as P,L as S}from"./LabelRenderer-CpKj86oT.js";import"./preload-helper-Dp1pzeXC.js";const y=R,V=P,$=o=>{const[E,w]=N.useState({}),l=Object.entries(E).filter(([,n])=>!n.fits);return a.jsxs("div",{className:"gap-md flex flex-col",children:[a.jsx("div",{style:{boxShadow:"0 0 0 1px #ccc",width:"fit-content"},children:a.jsx(S,{...o,onLayout:w})}),a.jsx("p",{className:"text-md",children:l.length?`Does not fit: ${l.map(([n,A])=>`${n} (${A.fontSizePt}pt)`).join(", ")}`:"All text fits."})]})},T={title:"Label/LabelRenderer",component:S,render:o=>a.jsx($,{...o}),parameters:{layout:"padded"}},s={args:{template:y,values:_.values}},t={args:{template:V,values:k.values,scale:.5}},e={args:{template:V,values:{...k.values,product_name:{text:"コータミン　８６Ｐ　コンク　業務用　高濃度タイプ　１８ｋｇ",origin:"sds"}},scale:.5}},r={args:{template:y,values:{}}};var c,p,m;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    template: a6,
    values: (a6Values as LabelValues).values
  }
}`,...(m=(p=s.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,i,d;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    template: kao,
    values: (kaoValues as LabelValues).values,
    scale: 0.5
  }
}`,...(d=(i=t.parameters)==null?void 0:i.docs)==null?void 0:d.source}}};var g,x,h,v,L;e.parameters={...e.parameters,docs:{...(g=e.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(h=(x=e.parameters)==null?void 0:x.docs)==null?void 0:h.source},description:{story:"A product name much longer than the sample: the text grows into its max box, then shrinks.",...(L=(v=e.parameters)==null?void 0:v.docs)==null?void 0:L.description}}};var b,f,j;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    template: a6,
    values: {}
  }
}`,...(j=(f=r.parameters)==null?void 0:f.docs)==null?void 0:j.source}}};const z=["GhsLabelA6","KaoShippingLabel","LongProductName","Empty"];export{r as Empty,s as GhsLabelA6,t as KaoShippingLabel,e as LongProductName,z as __namedExportsOrder,T as default};
