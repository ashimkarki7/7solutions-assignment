export type Item = {name: string; type: 'Fruit' | 'Vegetable'};
export const items: Item[] = [['Apple','Fruit'],['Broccoli','Vegetable'],['Mushroom','Vegetable'],['Banana','Fruit'],['Tomato','Vegetable'],['Orange','Fruit'],['Mango','Fruit'],['Pineapple','Fruit'],['Cucumber','Vegetable'],['Watermelon','Fruit'],['Carrot','Vegetable']].map(([name,type])=>({name,type:type as Item['type']}));
export type State = {main: Item[]; Fruit: Item[]; Vegetable: Item[]};
export const initialState: State = {main:items,Fruit:[],Vegetable:[]};
export function move(state:State,item:Item,toMain:boolean):State {
 const source=toMain?item.type:'main', target=toMain?'main':item.type;
 if(!state[source].some(x=>x.name===item.name)) return state;
 return {...state,[source]:state[source].filter(x=>x.name!==item.name),[target]:[...state[target],item]};
}
