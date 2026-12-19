import { defineField, defineType } from "sanity";
const req = (name:string, type:string, extra:object = {}) => defineField({ name, type, validation:(r:any) => r.required(), ...extra } as any);
export default defineType({ name:"saree", title:"Saree", type:"document", fields:[
  req("title","string"), req("slug","slug",{ options:{ source:"title" } }), req("code","string"),
  req("images","array",{ of:[{ type:"image", options:{ hotspot:true } }] }),
  defineField({ name:"price", type:"number", validation:r => r.required().positive() }),
  req("category","string",{ options:{ list:["Linen","Linen Kotta","Net Kotta","Modal","Semi Silk","Organza"] } }),
  req("fabric","string"), req("weave","string"),
  defineField({ name:"blouseIncluded", type:"boolean", initialValue:true }),
  defineField({ name:"description", type:"text" }),
  defineField({ name:"inStock", type:"boolean", initialValue:true }),
  defineField({ name:"featured", type:"boolean", initialValue:false }),
]});
