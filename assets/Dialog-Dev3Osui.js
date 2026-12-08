import{e as E,j as r,c}from"./iframe-DdJQRGxB.js";import{B as x}from"./Button-b6FJ7_IY.js";import{D as j,a as O,b as P,c as F,d as L}from"./index-DHepxnM4.js";const R=new Set(["text","search","email","url","tel","number","password"]),M='input, textarea, select, [role="combobox"], [contenteditable="true"]';function k(e){var n;if(e.hasAttribute("hidden")||e.closest('[aria-hidden="true"]')||e instanceof HTMLInputElement&&e.type==="hidden")return!1;const t=(n=e.ownerDocument.defaultView)==null?void 0:n.getComputedStyle(e);return(t==null?void 0:t.display)!=="none"&&(t==null?void 0:t.visibility)!=="hidden"}function V(e){if(e.getAttribute("aria-disabled")==="true")return!1;const t=e;return!t.disabled&&!t.readOnly}function I(e){const t=e.getAttribute("role");return t!==null&&t!=="textbox"||e.hasAttribute("aria-autocomplete")||e.hasAttribute("aria-haspopup")?!1:e instanceof HTMLTextAreaElement?!0:e instanceof HTMLInputElement?R.has(e.type):!1}function S(e){const t=Array.from(e.querySelectorAll(M)).filter(k).filter(V),n=t[0];return!n||!I(n)||n.value.trim()!==""&&t.length>1?null:n}function H(e){e.preventDefault();const t=e.currentTarget instanceof HTMLElement?e.currentTarget:e.target;if(!(t instanceof HTMLElement))return;const n=S(t);if(!n){t.focus();return}n.focus(),n.value!==""&&n.select()}const _={md:"max-w-screen-sm",lg:"max-w-screen-lg"},B=[{label:"Confirm",value:!0,intent:"primary"}],z=({isOpen:e,onClose:t,onCancel:n=i=>i(),title:f,children:h,busy:m,actions:p=B,cancellable:s=!0,cancelButtonLabel:v="キャンセル",allowClickOutside:g=!0,onOpenAutoFocus:y=H,bodyClassName:b,size:w="md"})=>{const[i,l]=E.useState(-1),u=m!==void 0?m:i!==-1,T=async a=>{const o=p.indexOf(a);if(a.onAction){l(o);const d=await a.onAction(t);if(l(-1),d===!1)return}else l(-1);e&&t(a.value)},D=()=>{n(t)},A=a=>{a.preventDefault(),s&&!u&&g&&n(t)},N=a=>{if(u){a.preventDefault();return}a.preventDefault(),n(t)};return r.jsx(j,{open:e,onOpenChange:t,children:r.jsx(O,{children:r.jsx(P,{className:`bg-surface-scrimmed top-0 left-0 z-dialog fixed h-full
            w-full`,children:r.jsxs(F,{"aria-describedby":void 0,onPointerDownOutside:A,onEscapeKeyDown:N,onOpenAutoFocus:y,className:c(`bg-surface-primary rounded-lg z-dialog min-w-96 max-md:flex
              max-md:max-h-[calc(100dvh-2rem)] max-md:w-[calc(100vw-2rem)]
              max-md:min-w-0 max-md:flex-col fixed top-1/2 left-1/2 w-2/3
              -translate-x-1/2 -translate-y-1/2 transform`,_[w]),children:[r.jsx("header",{className:"px-xl py-lg",children:f&&r.jsx(L,{className:`text-xxl text-body-primary font-bold flex
                    items-center leading-[1.2]`,children:f})}),r.jsx("div",{className:c(`border-divider-default bg-surface-secondary px-xl pt-md pb-xxl
                text-body-primary max-md:max-h-none max-md:min-h-0 max-md:flex-1
                max-h-[calc(100dvh-40px-68px-78px)] overflow-hidden
                overflow-y-auto border-y-1`,b),children:h}),r.jsxs("footer",{className:`px-xl py-md max-md:gap-xs max-md:flex-col-reverse flex
                justify-between`,children:[s&&r.jsx(x,{intent:"tertiary",onClick:D,disabled:u,className:"max-md:w-full",children:v}),r.jsx("div",{className:c(`gap-xs max-md:ml-0 max-md:flex-col-reverse max-md:*:w-full
                  flex`,{"ml-auto":!s}),children:p.map((a,o)=>{const{label:d,classNames:C,onAction:U,value:X,...q}=a;return r.jsx(x,{loading:i===o,...q,intent:a.intent||"primary",className:C,onClick:()=>T(a),children:d},o)})})]})]})})})})};z.__docgenInfo={description:"",methods:[],displayName:"Dialog",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"(value?: unknown) => void",signature:{arguments:[{type:{name:"unknown"},name:"value"}],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"(close: () => void) => void | Promise<void>",signature:{arguments:[{type:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},name:"close"}],return:{name:"union",raw:"void | Promise<void>",elements:[{name:"void"},{name:"Promise",elements:[{name:"void"}],raw:"Promise<void>"}]}}},description:"",defaultValue:{value:"(close) => close()",computed:!1}},children:{required:!0,tsType:{name:"ReactNode"},description:""},busy:{required:!1,tsType:{name:"boolean"},description:""},title:{required:!0,tsType:{name:"ReactNode"},description:""},actions:{required:!1,tsType:{name:"Array",elements:[{name:"DialogAction"}],raw:"DialogAction[]"},description:"",defaultValue:{value:`[
  {
    label: 'Confirm',
    value: true,
    intent: 'primary',
  },
]`,computed:!1}},cancellable:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},cancelButtonLabel:{required:!1,tsType:{name:"ReactNode"},description:"",defaultValue:{value:"'キャンセル'",computed:!1}},allowClickOutside:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},onOpenAutoFocus:{required:!1,tsType:{name:"ReactComponentProps['onOpenAutoFocus']",raw:`React.ComponentProps<
  typeof RadixDialog.Content
>['onOpenAutoFocus']`},description:`Focus handling when the dialog opens. Defaults to focusing the first
field the user can act on, and only when it is a plain text input or
textarea that is either empty or the only such field. Disabled and read
only controls are ignored. Pass a handler to override, e.g.
\`(e) => e.preventDefault()\` to never move the focus into the content.`,defaultValue:{value:`function focusFirstTextField(event: Event): void {
  // Take over the default focus handling in every case, so a field that
  // does not qualify is not focused instead.
  event.preventDefault();

  const root =
    event.currentTarget instanceof HTMLElement
      ? event.currentTarget
      : event.target;
  if (!(root instanceof HTMLElement)) return;

  const field = findFieldToFocus(root);

  if (!field) {
    // The dialog element is focusable itself (Radix gives it tabIndex -1).
    root.focus();
    return;
  }

  field.focus();

  // Select what is already there, so typing replaces the value rather than
  // appending to it. This is what a rename dialog is for, and it matches
  // the focus behaviour Radix applies by default.
  if (field.value !== '') {
    field.select();
  }
}`,computed:!1}},bodyClassName:{required:!1,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:"'md' | 'lg'",elements:[{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Maximum width of the dialog. Use `lg` for content laid out in columns,\nwhich does not read well at the default width.",defaultValue:{value:"'md'",computed:!1}}}};export{z as D};
