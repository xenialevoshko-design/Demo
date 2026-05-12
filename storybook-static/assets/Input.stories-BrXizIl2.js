import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{I as E}from"./Input-DOMBHyQz.js";import{L as F}from"./Label-CkrBd22h.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./cn-BLSKlp9E.js";import"./index-CZtncHKr.js";import"./index-DLHbBEj9.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-EXTQMK5R.js";const I="https://www.figma.com/design/Z7kXKQO9AfHJ3yUay20Vts/shadcn-ui-components-with-variables---Tailwind-classes---Updated-January-2026--Community-?node-id=73-1977",k={title:"Components/Input",component:E,tags:["autodocs"],parameters:{layout:"centered",design:{type:"figma",url:I}},argTypes:{type:{control:"select",options:["text","email","password","number","search","tel","url","file"]},placeholder:{control:"text"},disabled:{control:"boolean"}},args:{placeholder:"Email",type:"email",disabled:!1},decorators:[c=>e.jsx("div",{className:"w-72",children:e.jsx(c,{})})]},r={},a={args:{disabled:!0,placeholder:"Disabled input"}},s={args:{type:"file"}},o={args:{type:"password",placeholder:"••••••••"}},t={render:c=>e.jsxs("div",{className:"flex flex-col gap-2",children:[e.jsx(F,{htmlFor:"email",children:"Email"}),e.jsx(E,{id:"email",...c})]})},l={};var i,p,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(d=(p=r.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var n,m,u;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    disabled: true,
    placeholder: 'Disabled input'
  }
}`,...(u=(m=a.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var g,f,h;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    type: 'file'
  }
}`,...(h=(f=s.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var b,x,y;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    type: 'password',
    placeholder: '••••••••'
  }
}`,...(y=(x=o.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var w,j,L;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: args => <div className="flex flex-col gap-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" {...args} />
    </div>
}`,...(L=(j=t.parameters)==null?void 0:j.docs)==null?void 0:L.source}}};var D,S,v;l.parameters={...l.parameters,docs:{...(D=l.parameters)==null?void 0:D.docs,source:{originalSource:"{}",...(v=(S=l.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};const G=["Default","Disabled","File","Password","WithLabel","Playground"];export{r as Default,a as Disabled,s as File,o as Password,l as Playground,t as WithLabel,G as __namedExportsOrder,k as default};
