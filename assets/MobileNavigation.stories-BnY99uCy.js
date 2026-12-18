import{j as e,e as ee}from"./iframe-BhutrtbW.js";import{A as me}from"./AccountMenu-qHNuxsnR.js";import{D as ce}from"./DropdownMenu-DiHBIt_t.js";import{M as N,a as o,b as n,I as le,c as ae,d as de,L as ge}from"./MobileNavigation-cgKghpOk.js";import{c as se}from"./createReactComponent-DWfjUod6.js";import{I as j}from"./IconUser-ujMs9Try.js";import{I as ne}from"./IconLogout-CVVFVpBG.js";import"./preload-helper-Dp1pzeXC.js";import"./IconChevronDown-Dh9Vt9iK.js";import"./index-CSjEhf0a.js";import"./index-wyeNutyZ.js";import"./Combination-DTxnX4JX.js";import"./index-DA0cQ5_c.js";import"./index-DvXQqyFC.js";import"./aria-hidden-eg3tvo30.js";import"./IconX-gbUohxwI.js";import"./index-CVn-xbB2.js";/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=[["path",{d:"M9 6.371c0 4.418 -2.239 6.629 -5 6.629",key:"svg-0"}],["path",{d:"M4 6.371h7",key:"svg-1"}],["path",{d:"M5 9c0 2.144 2.252 3.908 6 4",key:"svg-2"}],["path",{d:"M12 20l4 -9l4 9",key:"svg-3"}],["path",{d:"M19.1 18h-6.2",key:"svg-4"}],["path",{d:"M6.694 3l.793 .582",key:"svg-5"}]],ue=se("outline","language","Language",pe);/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const he=[["path",{d:"M3.5 5.5l1.5 1.5l2.5 -2.5",key:"svg-0"}],["path",{d:"M3.5 11.5l1.5 1.5l2.5 -2.5",key:"svg-1"}],["path",{d:"M3.5 17.5l1.5 1.5l2.5 -2.5",key:"svg-2"}],["path",{d:"M11 6l9 0",key:"svg-3"}],["path",{d:"M11 12l9 0",key:"svg-4"}],["path",{d:"M11 18l9 0",key:"svg-5"}]],xe=se("outline","list-check","ListCheck",he),We={title:"Components/MobileNavigation",component:N,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/f46iSbgpNKClOOIDRfG7AB/Master-v2.0-SDS%E7%AE%A1%E7%90%86%EF%BC%88JP_Products%EF%BC%89?node-id=11774-61127"}},globals:{viewport:{value:"mobile",isRotated:!1}},args:{header:e.jsx(ge,{}),children:null}},re=()=>{const[s,t]=ee.useState("/sds"),i=(M,te,oe)=>e.jsx(n,{asChild:!0,variant:s===M?"selected":"default",children:e.jsxs("a",{href:M,className:"gap-xs flex items-center",onClick:ie=>{ie.preventDefault(),t(M)},children:[te,oe]})});return e.jsxs(o,{children:[i("/sds",e.jsx(ae,{size:20,className:"shrink-0"}),"SDS一覧"),i("/settings/account",e.jsx(j,{size:20,className:"shrink-0"}),"マイページ"),e.jsxs(n,{className:"gap-xs",children:[e.jsx(ne,{size:20,className:"shrink-0"}),"ログアウト"]})]})},v=()=>e.jsx("main",{className:"p-md space-y-sm",children:Array.from({length:30},(s,t)=>e.jsxs("p",{className:"text-body-primary",children:["ページの内容 ",t+1]},t))}),a={render:s=>e.jsxs(e.Fragment,{children:[e.jsx(N,{...s,children:e.jsx(re,{})}),e.jsx(v,{})]})},m={args:{openMenuIndicator:!0,openMenuLabel:"メニューを開く（未読のお知らせがあります）"},render:a.render},r={args:{menuTop:"松本 一紀 ・ 管理者権限でログイン中",end:e.jsx(me,{userName:"松本 一紀",loggedAsRole:"管理者権限でログイン中",children:e.jsx(ce,{children:"マイページ"})})},render:a.render},c={args:{...r.args,menuEnd:e.jsxs("span",{className:"text-body-primary gap-xxs text-sm flex items-center",children:[e.jsx(j,{size:16,className:"shrink-0"}),"松本 一紀"]})},render:a.render},l={args:{...r.args,animation:{in:"animate-in slide-in-from-left",out:"animate-out slide-out-to-left"}},render:a.render},d={args:{...r.args,animation:{in:"animate-in slide-in-from-right",out:"animate-out slide-out-to-right"}},render:a.render},g={args:{...r.args,animation:{in:"animate-in slide-in-from-bottom",out:"animate-out slide-out-to-bottom"}},render:a.render},Ne=()=>{const[s,t]=ee.useState("ja");return e.jsxs(n,{closeOnSelect:!1,className:"gap-xs",onClick:()=>t(i=>i==="ja"?"en":"ja"),children:[e.jsx(ue,{size:20,className:"shrink-0"}),s==="ja"?"日本語":"English"]})},p={args:{menuTop:"松本 一紀 ・ 管理者権限でログイン中"},render:s=>e.jsxs(e.Fragment,{children:[e.jsxs(N,{...s,children:[e.jsx(re,{}),e.jsx(o,{title:"表示言語",children:e.jsx(Ne,{})})]}),e.jsx(v,{})]})},u={args:{menuTop:"松本 一紀 ・ 管理者権限でログイン中",animation:{in:"animate-in fade-in zoom-in-95",out:"animate-out fade-out zoom-out-95",duration:200,easing:"ease-out"}},render:a.render},h={args:{menuTop:"松本 一紀 ・ 管理者権限でログイン中",animation:!1},render:a.render},x={args:{menuTop:"松本 一紀 ・ 管理者権限でログイン中"},render:s=>e.jsxs(e.Fragment,{children:[e.jsxs(N,{...s,children:[e.jsxs(o,{title:"SDS管理",children:[e.jsxs(n,{className:"gap-xs",children:[e.jsx(le,{size:20,className:"shrink-0"}),"SDS登録"]}),e.jsxs(n,{variant:"selected",className:"gap-xs",children:[e.jsx(ae,{size:20,className:"shrink-0"}),"SDS一覧"]}),e.jsxs(n,{className:"gap-xs",children:[e.jsx(de,{size:20,className:"shrink-0"}),"データ化不備一覧"]})]}),e.jsx(o,{title:"アプリケーション",children:e.jsxs(n,{className:"gap-xs",children:[e.jsx(xe,{size:20,className:"shrink-0"}),"法規制チェックリスト"]})}),e.jsxs(o,{title:"アカウント",children:[e.jsxs(n,{className:"gap-xs",children:[e.jsx(j,{size:20,className:"shrink-0"}),"マイページ"]}),e.jsxs(n,{className:"gap-xs",children:[e.jsx(ne,{size:20,className:"shrink-0"}),"ログアウト"]})]})]}),e.jsx(v,{})]})};var f,b,I;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => <>
      <MobileNavigation {...args}>
        <Items />
      </MobileNavigation>
      <PageContent />
    </>
}`,...(I=(b=a.parameters)==null?void 0:b.docs)==null?void 0:I.source}}};var S,k,D;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    openMenuIndicator: true,
    openMenuLabel: 'メニューを開く（未読のお知らせがあります）'
  },
  render: Default.render
}`,...(D=(k=m.parameters)==null?void 0:k.docs)==null?void 0:D.source}}};var y,z,A;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    menuTop: '松本 一紀 ・ 管理者権限でログイン中',
    end: <AccountMenu userName="松本 一紀" loggedAsRole="管理者権限でログイン中">
        <DropdownItem>マイページ</DropdownItem>
      </AccountMenu>
  },
  render: Default.render
}`,...(A=(z=r.parameters)==null?void 0:z.docs)==null?void 0:A.source}}};var C,E,L;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...WithEndAndMenuTop.args,
    menuEnd: <span className="text-body-primary gap-xxs text-sm flex items-center">
        <IconUser size={16} className="shrink-0" />
        松本 一紀
      </span>
  },
  render: Default.render
}`,...(L=(E=c.parameters)==null?void 0:E.docs)==null?void 0:L.source}}};var T,F,W;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...WithEndAndMenuTop.args,
    animation: {
      in: 'animate-in slide-in-from-left',
      out: 'animate-out slide-out-to-left'
    }
  },
  render: Default.render
}`,...(W=(F=l.parameters)==null?void 0:F.docs)==null?void 0:W.source}}};var O,R,_;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...WithEndAndMenuTop.args,
    animation: {
      in: 'animate-in slide-in-from-right',
      out: 'animate-out slide-out-to-right'
    }
  },
  render: Default.render
}`,...(_=(R=d.parameters)==null?void 0:R.docs)==null?void 0:_.source}}};var w,P,B;g.parameters={...g.parameters,docs:{...(w=g.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...WithEndAndMenuTop.args,
    animation: {
      in: 'animate-in slide-in-from-bottom',
      out: 'animate-out slide-out-to-bottom'
    }
  },
  render: Default.render
}`,...(B=(P=g.parameters)==null?void 0:P.docs)==null?void 0:B.source}}};var U,K,G;p.parameters={...p.parameters,docs:{...(U=p.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    menuTop: '松本 一紀 ・ 管理者権限でログイン中'
  },
  render: args => <>
      <MobileNavigation {...args}>
        <Items />
        <MobileNavigationSection title="表示言語">
          <LanguageItem />
        </MobileNavigationSection>
      </MobileNavigation>
      <PageContent />
    </>
}`,...(G=(K=p.parameters)==null?void 0:K.docs)==null?void 0:G.source}}};var J,$,q;u.parameters={...u.parameters,docs:{...(J=u.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    menuTop: '松本 一紀 ・ 管理者権限でログイン中',
    animation: {
      in: 'animate-in fade-in zoom-in-95',
      out: 'animate-out fade-out zoom-out-95',
      duration: 200,
      easing: 'ease-out'
    }
  },
  render: Default.render
}`,...(q=($=u.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var H,Q,V;h.parameters={...h.parameters,docs:{...(H=h.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    menuTop: '松本 一紀 ・ 管理者権限でログイン中',
    animation: false
  },
  render: Default.render
}`,...(V=(Q=h.parameters)==null?void 0:Q.docs)==null?void 0:V.source}}};var X,Y,Z;x.parameters={...x.parameters,docs:{...(X=x.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    menuTop: '松本 一紀 ・ 管理者権限でログイン中'
  },
  render: args => <>
      <MobileNavigation {...args}>
        <MobileNavigationSection title="SDS管理">
          <MobileNavigationItem className="gap-xs">
            <IconUpload size={20} className="shrink-0" />
            SDS登録
          </MobileNavigationItem>
          <MobileNavigationItem variant="selected" className="gap-xs">
            <IconTable size={20} className="shrink-0" />
            SDS一覧
          </MobileNavigationItem>
          <MobileNavigationItem className="gap-xs">
            <IconFileAlert size={20} className="shrink-0" />
            データ化不備一覧
          </MobileNavigationItem>
        </MobileNavigationSection>
        <MobileNavigationSection title="アプリケーション">
          <MobileNavigationItem className="gap-xs">
            <IconListCheck size={20} className="shrink-0" />
            法規制チェックリスト
          </MobileNavigationItem>
        </MobileNavigationSection>
        <MobileNavigationSection title="アカウント">
          <MobileNavigationItem className="gap-xs">
            <IconUser size={20} className="shrink-0" />
            マイページ
          </MobileNavigationItem>
          <MobileNavigationItem className="gap-xs">
            <IconLogout size={20} className="shrink-0" />
            ログアウト
          </MobileNavigationItem>
        </MobileNavigationSection>
      </MobileNavigation>
      <PageContent />
    </>
}`,...(Z=(Y=x.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};const Oe=["Default","WithOpenMenuIndicator","WithEndAndMenuTop","WithSimplerMenuEnd","FromLeft","FromRight","FromBottom","WithItemKeepingMenuOpen","CustomAnimation","NoAnimation","LongerMenu"];export{u as CustomAnimation,a as Default,g as FromBottom,l as FromLeft,d as FromRight,x as LongerMenu,h as NoAnimation,r as WithEndAndMenuTop,p as WithItemKeepingMenuOpen,m as WithOpenMenuIndicator,c as WithSimplerMenuEnd,Oe as __namedExportsOrder,We as default};
