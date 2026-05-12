import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{r as s}from"./index-pP6CS22B.js";import{c as d}from"./cn-BLSKlp9E.js";import{B as y}from"./Button-Ct8CBdFp.js";import{I as v}from"./Input-DOMBHyQz.js";import{L as F}from"./Label-CkrBd22h.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-EXTQMK5R.js";import"./index-CZtncHKr.js";import"./index-DLHbBEj9.js";const o=s.forwardRef(({className:r,...a},t)=>e.jsx("div",{ref:t,className:d("rounded-lg border bg-card text-card-foreground shadow-sm",r),...a}));o.displayName="Card";const c=s.forwardRef(({className:r,...a},t)=>e.jsx("div",{ref:t,className:d("flex flex-col space-y-1.5 p-6",r),...a}));c.displayName="CardHeader";const i=s.forwardRef(({className:r,...a},t)=>e.jsx("h3",{ref:t,className:d("text-2xl font-semibold leading-none tracking-tight",r),...a}));i.displayName="CardTitle";const l=s.forwardRef(({className:r,...a},t)=>e.jsx("p",{ref:t,className:d("text-sm text-muted-foreground",r),...a}));l.displayName="CardDescription";const n=s.forwardRef(({className:r,...a},t)=>e.jsx("div",{ref:t,className:d("p-6 pt-0",r),...a}));n.displayName="CardContent";const p=s.forwardRef(({className:r,...a},t)=>e.jsx("div",{ref:t,className:d("flex items-center p-6 pt-0",r),...a}));p.displayName="CardFooter";try{o.displayName="Card",o.__docgenInfo={description:"",displayName:"Card",props:{}}}catch{}try{c.displayName="CardHeader",c.__docgenInfo={description:"",displayName:"CardHeader",props:{}}}catch{}try{i.displayName="CardTitle",i.__docgenInfo={description:"",displayName:"CardTitle",props:{}}}catch{}try{l.displayName="CardDescription",l.__docgenInfo={description:"",displayName:"CardDescription",props:{}}}catch{}try{n.displayName="CardContent",n.__docgenInfo={description:"",displayName:"CardContent",props:{}}}catch{}try{p.displayName="CardFooter",p.__docgenInfo={description:"",displayName:"CardFooter",props:{}}}catch{}const T="https://www.figma.com/design/Z7kXKQO9AfHJ3yUay20Vts/shadcn-ui-components-with-variables---Tailwind-classes---Updated-January-2026--Community-?node-id=72-2721",z={title:"Components/Card",component:o,tags:["autodocs"],parameters:{layout:"centered",design:{type:"figma",url:T}}},m={render:()=>e.jsxs(o,{className:"w-[350px]",children:[e.jsxs(c,{children:[e.jsx(i,{children:"Create project"}),e.jsx(l,{children:"Deploy your new project in one-click."})]}),e.jsx(n,{children:e.jsx("form",{children:e.jsx("div",{className:"grid w-full items-center gap-4",children:e.jsxs("div",{className:"flex flex-col space-y-1.5",children:[e.jsx(F,{htmlFor:"name",children:"Name"}),e.jsx(v,{id:"name",placeholder:"Name of your project"})]})})})}),e.jsxs(p,{className:"flex justify-between",children:[e.jsx(y,{variant:"outline",children:"Cancel"}),e.jsx(y,{children:"Deploy"})]})]})},C={render:()=>e.jsx(o,{className:"w-[300px]",children:e.jsx(n,{className:"p-6",children:e.jsx("p",{className:"text-sm",children:"A card with only content — no header or footer."})})})},x={render:()=>e.jsxs(o,{className:"w-[350px]",children:[e.jsxs(c,{children:[e.jsx(i,{children:"Title"}),e.jsx(l,{children:"Description goes here."})]}),e.jsx(n,{children:"Body content."}),e.jsx(p,{children:e.jsx(y,{size:"sm",children:"Action"})})]})};var f,_,h;m.parameters={...m.parameters,docs:{...(f=m.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Name of your project" />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
}`,...(h=(_=m.parameters)==null?void 0:_.docs)==null?void 0:h.source}}};var u,N,j;C.parameters={...C.parameters,docs:{...(u=C.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => <Card className="w-[300px]">
      <CardContent className="p-6">
        <p className="text-sm">A card with only content — no header or footer.</p>
      </CardContent>
    </Card>
}`,...(j=(N=C.parameters)==null?void 0:N.docs)==null?void 0:j.source}}};var g,w,D;x.parameters={...x.parameters,docs:{...(g=x.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Title</CardTitle>
        <CardDescription>Description goes here.</CardDescription>
      </CardHeader>
      <CardContent>Body content.</CardContent>
      <CardFooter>
        <Button size="sm">Action</Button>
      </CardFooter>
    </Card>
}`,...(D=(w=x.parameters)==null?void 0:w.docs)==null?void 0:D.source}}};const J=["Default","MinimalContent","Playground"];export{m as Default,C as MinimalContent,x as Playground,J as __namedExportsOrder,z as default};
