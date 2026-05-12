import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{r as j}from"./index-pP6CS22B.js";import{P as _}from"./index-CZtncHKr.js";import{c as O}from"./cn-BLSKlp9E.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-DLHbBEj9.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";var P="Separator",m="horizontal",R=["horizontal","vertical"],S=j.forwardRef((r,t)=>{const{decorative:c,orientation:s=m,...d}=r,l=z(s)?s:m,w=c?{role:"none"}:{"aria-orientation":l==="vertical"?l:void 0,role:"separator"};return e.jsx(_.div,{"data-orientation":l,...w,...d,ref:t})});S.displayName=P;function z(r){return R.includes(r)}var I=S;const a=j.forwardRef(({className:r,orientation:t="horizontal",decorative:c=!0,...s},d)=>e.jsx(I,{ref:d,decorative:c,orientation:t,className:O("shrink-0 bg-border",t==="horizontal"?"h-px w-full":"h-full w-px",r),...s}));a.displayName=I.displayName;try{a.displayName="Separator",a.__docgenInfo={description:"",displayName:"Separator",props:{asChild:{defaultValue:null,description:"",name:"asChild",required:!1,type:{name:"boolean"}}}}}catch{}const A="https://www.figma.com/design/Z7kXKQO9AfHJ3yUay20Vts/shadcn-ui-components-with-variables---Tailwind-classes---Updated-January-2026--Community-?node-id=73-1987",B={title:"Components/Separator",component:a,tags:["autodocs"],parameters:{layout:"centered",design:{type:"figma",url:A}},argTypes:{orientation:{control:"inline-radio",options:["horizontal","vertical"]}},args:{orientation:"horizontal"}},o={render:r=>e.jsxs("div",{className:"w-72 space-y-2",children:[e.jsx("div",{className:"text-sm",children:"Radix Primitives"}),e.jsx("div",{className:"text-sm text-muted-foreground",children:"An open-source UI component library."}),e.jsx(a,{...r,className:"my-4"}),e.jsxs("div",{className:"flex h-5 items-center space-x-4 text-sm",children:[e.jsx("div",{children:"Blog"}),e.jsx(a,{orientation:"vertical"}),e.jsx("div",{children:"Docs"}),e.jsx(a,{orientation:"vertical"}),e.jsx("div",{children:"Source"})]})]})},i={args:{orientation:"vertical"},render:r=>e.jsxs("div",{className:"flex h-12 items-center gap-4 text-sm",children:[e.jsx("span",{children:"Item 1"}),e.jsx(a,{...r}),e.jsx("span",{children:"Item 2"}),e.jsx(a,{...r}),e.jsx("span",{children:"Item 3"})]})},n={render:r=>e.jsx("div",{className:r.orientation==="vertical"?"h-12 flex":"w-72",children:e.jsx(a,{...r})})};var p,v,x;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: args => <div className="w-72 space-y-2">
      <div className="text-sm">Radix Primitives</div>
      <div className="text-sm text-muted-foreground">An open-source UI component library.</div>
      <Separator {...args} className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-sm">
        <div>Blog</div>
        <Separator orientation="vertical" />
        <div>Docs</div>
        <Separator orientation="vertical" />
        <div>Source</div>
      </div>
    </div>
}`,...(x=(v=o.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var u,h,g;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  render: args => <div className="flex h-12 items-center gap-4 text-sm">
      <span>Item 1</span>
      <Separator {...args} />
      <span>Item 2</span>
      <Separator {...args} />
      <span>Item 3</span>
    </div>
}`,...(g=(h=i.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};var f,N,y;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => <div className={args.orientation === 'vertical' ? 'h-12 flex' : 'w-72'}>
      <Separator {...args} />
    </div>
}`,...(y=(N=n.parameters)==null?void 0:N.docs)==null?void 0:y.source}}};const F=["Horizontal","Vertical","Playground"];export{o as Horizontal,n as Playground,i as Vertical,F as __namedExportsOrder,B as default};
