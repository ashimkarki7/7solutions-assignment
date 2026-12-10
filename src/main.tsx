import {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {initialState,move,type Item} from './model';
import './style.css';
function App(){
 const [state,setState]=useState(initialState);
 const timers=useRef(new Map<string,ReturnType<typeof setTimeout>>());
 useEffect(()=>{const active=timers.current;return()=>{active.forEach(clearTimeout);active.clear();};},[]);
 function restore(item:Item){const timer=timers.current.get(item.name);if(timer!==undefined)clearTimeout(timer);timers.current.delete(item.name);setState(s=>move(s,item,true));}
 function sort(item:Item){if(timers.current.has(item.name))return;setState(s=>move(s,item,false));const timer=setTimeout(()=>{if(timers.current.get(item.name)===timer)restore(item);},5000);timers.current.set(item.name,timer);}
 return <main><header><p>7SOLUTIONS / FRONTEND CHALLENGE</p><h1>Auto Delete Todo List</h1><p>Choose an item to sort it. It returns after five seconds, or click it to return immediately.</p></header><div className="board">{(['main','Fruit','Vegetable'] as const).map(column=><section key={column} aria-label={column==='main'?'Main list':column}><h2>{column==='main'?'Main list':column} <span>{state[column].length}</span></h2><div className="items">{state[column].map(item=><button key={item.name} onClick={()=>column==='main'?sort(item):restore(item)}>{item.name}</button>)}{!state[column].length&&<p className="empty">No items</p>}</div></section>)}</div></main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
