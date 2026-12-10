export type User={firstName:string;lastName:string;gender:string;age:number;hair:{color:string};address:{postalCode:string};company:{department:string}};
type Aggregate={male:number;female:number;min:number;max:number;hair:Record<string,number>;addressUser:Record<string,string>};
export function groupUsers(users:User[]){
 const groups=new Map<string,Aggregate>();
 for(const u of users){const department=u.company.department;let g=groups.get(department);if(!g){g={male:0,female:0,min:Infinity,max:-Infinity,hair:Object.create(null),addressUser:Object.create(null)};groups.set(department,g);}if(u.gender==='male')g.male++;else if(u.gender==='female')g.female++;g.min=Math.min(g.min,u.age);g.max=Math.max(g.max,u.age);g.hair[u.hair.color]=(g.hair[u.hair.color]??0)+1;g.addressUser[u.firstName+u.lastName]=u.address.postalCode;}
 return Object.fromEntries(Array.from(groups,([department,{min,max,...g}])=>[department,{...g,ageRange:`${min}-${max}`} ]));
}
