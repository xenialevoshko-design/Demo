import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{r as d}from"./index-pP6CS22B.js";import{c as j}from"./index-EXTQMK5R.js";import{c as p}from"./cn-BLSKlp9E.js";import{c as _}from"./createLucideIcon-BS1ih3G0.js";import"./_commonjsHelpers-Cpj98o6Y.js";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T=_("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=_("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]),D=j("relative w-full rounded-lg border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7",{variants:{variant:{default:"bg-background text-foreground",destructive:"border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive"}},defaultVariants:{variant:"default"}}),t=d.forwardRef(({className:r,variant:i,...l},w)=>e.jsx("div",{ref:w,role:"alert",className:p(D({variant:i}),r),...l}));t.displayName="Alert";const a=d.forwardRef(({className:r,...i},l)=>e.jsx("h5",{ref:l,className:p("mb-1 font-medium leading-none tracking-tight",r),...i}));a.displayName="AlertTitle";const s=d.forwardRef(({className:r,...i},l)=>e.jsx("div",{ref:l,className:p("text-sm [&_p]:leading-relaxed",r),...i}));s.displayName="AlertDescription";try{t.displayName="Alert",t.__docgenInfo={description:"",displayName:"Alert",props:{variant:{defaultValue:null,description:"",name:"variant",required:!1,type:{name:'"default" | "destructive" | null'}}}}}catch{}try{a.displayName="AlertTitle",a.__docgenInfo={description:"",displayName:"AlertTitle",props:{}}}catch{}try{s.displayName="AlertDescription",s.__docgenInfo={description:"",displayName:"AlertDescription",props:{}}}catch{}const k="https://www.figma.com/design/Z7kXKQO9AfHJ3yUay20Vts/shadcn-ui-components-with-variables---Tailwind-classes---Updated-January-2026--Community-?node-id=72-2633",R={title:"Components/Alert",component:t,tags:["autodocs"],parameters:{layout:"centered",design:{type:"figma",url:k}},argTypes:{variant:{control:"inline-radio",options:["default","destructive"],description:'Visual variant from the Figma "Variant" property.'}},args:{variant:"default"}},n={render:r=>e.jsxs(t,{...r,className:"w-[460px]",children:[e.jsx(N,{className:"h-4 w-4"}),e.jsx(a,{children:"Heads up!"}),e.jsx(s,{children:"You can add components to your app using the cli."})]})},o={args:{variant:"destructive"},render:r=>e.jsxs(t,{...r,className:"w-[460px]",children:[e.jsx(T,{className:"h-4 w-4"}),e.jsx(a,{children:"Error"}),e.jsx(s,{children:"Your session has expired. Please log in again."})]})},c={render:r=>e.jsxs(t,{...r,className:"w-[460px]",children:[e.jsx(N,{className:"h-4 w-4"}),e.jsx(a,{children:"Alert title"}),e.jsx(s,{children:"Alert description body."})]})};var m,u,g;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => <Alert {...args} className="w-[460px]">
      <Terminal className="h-4 w-4" />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to your app using the cli.
      </AlertDescription>
    </Alert>
}`,...(g=(u=n.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var y,x,A;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    variant: 'destructive'
  },
  render: args => <Alert {...args} className="w-[460px]">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Your session has expired. Please log in again.
      </AlertDescription>
    </Alert>
}`,...(A=(x=o.parameters)==null?void 0:x.docs)==null?void 0:A.source}}};var f,v,h;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => <Alert {...args} className="w-[460px]">
      <Terminal className="h-4 w-4" />
      <AlertTitle>Alert title</AlertTitle>
      <AlertDescription>Alert description body.</AlertDescription>
    </Alert>
}`,...(h=(v=c.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};const P=["Default","Destructive","Playground"];export{n as Default,o as Destructive,c as Playground,P as __namedExportsOrder,R as default};
