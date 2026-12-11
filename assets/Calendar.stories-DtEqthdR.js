import{j as a}from"./iframe-C2Mrwn2W.js";import{C as d}from"./Calendar-BfIFEY9P.js";import"./preload-helper-Dp1pzeXC.js";const _={title:"Components/Calendar",component:d,parameters:{layout:"centered",docs:{description:{component:"A standalone calendar component built with react-day-picker featuring Japanese month/year formatting with English weekdays."}}},argTypes:{value:{control:"date",description:"The selected date value"},onChange:{action:"onChange",description:"Callback function called when the date selection changes"},defaultValue:{control:"date",description:"The default date value for uncontrolled usage"},minDate:{control:"date",description:"The minimum selectable date"},maxDate:{control:"date",description:"The maximum selectable date"},disabled:{control:"boolean",description:"Whether the calendar is disabled"},footer:{control:"text",description:"Content shown under the day grid, e.g. why some dates cannot be selected"},showOutsideDays:{control:"boolean",description:"Whether to show days outside the current month"},fixedWeeks:{control:"boolean",description:"Whether to use fixed weeks (always show 6 weeks)"},animate:{control:"boolean",description:"Whether to enable animations"},defaultMonth:{control:"date",description:"The month to display by default"},inline:{control:"boolean",description:"Whether the calendar is rendered inline (true) or as an overlay (false). Controls shadow application."},className:{control:"text",description:"Custom class name for the calendar container"}}},e={args:{showOutsideDays:!0,fixedWeeks:!0,animate:!0}},s={args:{...e.args,minDate:new Date("2025-01-01"),maxDate:new Date("2025-12-31")}},t={args:{...e.args,defaultMonth:new Date("2025-06-01"),maxDate:new Date("2025-06-15"),footer:"終了日（2025年06月15日）以前の日付を選択できます"}},r={args:{...e.args,showOutsideDays:!1}},n={args:{...e.args,fixedWeeks:!1}},o={args:{...e.args,inline:!0},parameters:{docs:{description:{story:"Calendar with inline=true - no shadow applied, suitable for inline usage within forms or pages."}}}},i={args:{...e.args,inline:!1},parameters:{docs:{description:{story:"Calendar with inline=false (default) - shadow applied, suitable for overlay usage in popovers or modals."}}}},l={render:()=>a.jsxs("div",{className:"space-y-8",children:[a.jsxs("div",{children:[a.jsx("h3",{className:"text-lg font-semibold mb-4",children:"Inline Calendar (inline=true)"}),a.jsx("p",{className:"text-sm text-body-secondary mb-4",children:"No shadow - suitable for inline usage"}),a.jsx(d,{inline:!0,showOutsideDays:!0,fixedWeeks:!0,animate:!0})]}),a.jsxs("div",{children:[a.jsx("h3",{className:"text-lg font-semibold mb-4",children:"Overlay Calendar (inline=false)"}),a.jsx("p",{className:"text-sm text-body-secondary mb-4",children:"With shadow - suitable for popover/modal usage"}),a.jsx(d,{inline:!1,showOutsideDays:!0,fixedWeeks:!0,animate:!0})]})]}),parameters:{docs:{description:{story:"Side-by-side comparison showing the visual difference between inline and overlay calendar displays."}}}};var c,u,m;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    showOutsideDays: true,
    fixedWeeks: true,
    animate: true
  }
}`,...(m=(u=e.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var p,h,f;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    minDate: new Date('2025-01-01'),
    maxDate: new Date('2025-12-31')
  }
}`,...(f=(h=s.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var g,y,w;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    defaultMonth: new Date('2025-06-01'),
    maxDate: new Date('2025-06-15'),
    footer: '終了日（2025年06月15日）以前の日付を選択できます'
  }
}`,...(w=(y=t.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var x,b,D;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showOutsideDays: false
  }
}`,...(D=(b=r.parameters)==null?void 0:b.docs)==null?void 0:D.source}}};var v,W,C;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    fixedWeeks: false
  }
}`,...(C=(W=n.parameters)==null?void 0:W.docs)==null?void 0:C.source}}};var O,k,N;o.parameters={...o.parameters,docs:{...(O=o.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    inline: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Calendar with inline=true - no shadow applied, suitable for inline usage within forms or pages.'
      }
    }
  }
}`,...(N=(k=o.parameters)==null?void 0:k.docs)==null?void 0:N.source}}};var j,S,I;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    inline: false
  },
  parameters: {
    docs: {
      description: {
        story: 'Calendar with inline=false (default) - shadow applied, suitable for overlay usage in popovers or modals.'
      }
    }
  }
}`,...(I=(S=i.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};var T,F,E;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">
          Inline Calendar (inline=true)
        </h3>
        <p className="text-sm text-body-secondary mb-4">
          No shadow - suitable for inline usage
        </p>
        <Calendar inline={true} showOutsideDays={true} fixedWeeks={true} animate={true} />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">
          Overlay Calendar (inline=false)
        </h3>
        <p className="text-sm text-body-secondary mb-4">
          With shadow - suitable for popover/modal usage
        </p>
        <Calendar inline={false} showOutsideDays={true} fixedWeeks={true} animate={true} />
      </div>
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Side-by-side comparison showing the visual difference between inline and overlay calendar displays.'
      }
    }
  }
}`,...(E=(F=l.parameters)==null?void 0:F.docs)==null?void 0:E.source}}};const A=["Default","WithDateRange","WithFooter","WithoutOutsideDays","WithoutFixedWeeks","InlineDisplay","OverlayDisplay","InlineVsOverlayComparison"];export{e as Default,o as InlineDisplay,l as InlineVsOverlayComparison,i as OverlayDisplay,s as WithDateRange,t as WithFooter,n as WithoutFixedWeeks,r as WithoutOutsideDays,A as __namedExportsOrder,_ as default};
