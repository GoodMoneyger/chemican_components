import{j as r}from"./iframe-Nf_6hgOg.js";import{B as a}from"./Button-BBIIZQaZ.js";import{I as i}from"./IconCheck-BQbDsPUM.js";import{I as C}from"./IconX-BvR97LTa.js";import{I}from"./IconArrowRight-C4Jwb9Fq.js";import{c as b}from"./createReactComponent-H7kXu_MU.js";import"./preload-helper-Dp1pzeXC.js";import"./ProgressIndicator-B-z5TvWm.js";/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=[["path",{d:"M5 12l14 0",key:"svg-0"}],["path",{d:"M5 12l6 6",key:"svg-1"}],["path",{d:"M5 12l6 -6",key:"svg-2"}]],B=b("outline","arrow-left","ArrowLeft",w),c={IconArrowLeft:B,IconArrowRight:I,IconX:C,IconCheck:i,None:void 0},M={title:"Components/Button",component:a,argTypes:{children:{control:{type:"text"}},intent:{control:{type:"select"},options:["primary","secondary","tertiary","text"]},size:{control:{type:"select"},options:["icon","xs","sm","md","lg","xl"]},disabled:{control:{type:"boolean"}},loading:{control:{type:"boolean"}},danger:{control:{type:"boolean"}},icon:{control:{type:"select"},options:["None","IconArrowLeft","IconArrowRight","IconX","IconCheck"],mapping:c},trailingIcon:{control:{type:"select"},options:["None","IconArrowLeft","IconArrowRight","IconX","IconCheck"],mapping:c}},parameters:{design:{type:"figma",url:"https://www.figma.com/design/f46iSbgpNKClOOIDRfG7AB/Master-v2.0-SDS%E7%AE%A1%E7%90%86%EF%BC%88JP_Products%EF%BC%89?node-id=6129-2237&m=dev"},radixDocs:{primitive:"Slot",url:"https://www.radix-ui.com/primitives/docs/utilities/slot"}}},s=e=>e.asChild?r.jsx(a,{...e,asChild:!0,children:r.jsx("a",{href:"#",children:e.children})}):r.jsx(a,{...e,children:e.children}),t=s.bind({});t.args={intent:"primary",size:"md",disabled:!1,loading:!1,icon:void 0,trailingIcon:void 0,asChild:!1,children:"ラベル",danger:!1};const o=s.bind({});o.args={intent:"primary",size:"md",disabled:!1,loading:!1,icon:i,trailingIcon:void 0,asChild:!1,danger:!1};o.parameters={docs:{description:{story:"Icon-only buttons are automatically styled when a single icon is provided without any text. The button becomes square (1:1 aspect ratio) with appropriate padding. To create an icon-only button, provide either the `icon` or `trailingIcon` prop (not both) and omit the `children` prop."}}};const n=s.bind({});n.args={intent:"primary",size:"icon",disabled:!1,loading:!1,icon:i,trailingIcon:void 0,asChild:!1,danger:!1};n.parameters={docs:{description:{story:"The `icon` size variant is specifically designed for icon-only buttons. It should only be used when there is an icon and no children/text content."}}};var l,d,p;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`args => {
  const asChild = args.asChild;
  if (asChild) {
    return <Button {...args} asChild>
        <a href="#">{args.children}</a>
      </Button>;
  }
  return <Button {...args}>{args.children}</Button>;
}`,...(p=(d=t.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var h,m,g;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`args => {
  const asChild = args.asChild;
  if (asChild) {
    return <Button {...args} asChild>
        <a href="#">{args.children}</a>
      </Button>;
  }
  return <Button {...args}>{args.children}</Button>;
}`,...(g=(m=o.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var u,f,y;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`args => {
  const asChild = args.asChild;
  if (asChild) {
    return <Button {...args} asChild>
        <a href="#">{args.children}</a>
      </Button>;
  }
  return <Button {...args}>{args.children}</Button>;
}`,...(y=(f=n.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};const N=["Primary","IconOnly","IconSize"];export{o as IconOnly,n as IconSize,t as Primary,N as __namedExportsOrder,M as default};
