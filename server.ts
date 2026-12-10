import express from 'express';
import {groupUsers,type User} from './src/group.ts';
const app=express();
app.get('/api/departments',async (_req,res)=>{try{const response=await fetch('https://dummyjson.com/users?limit=0',{signal:AbortSignal.timeout(10000)});if(!response.ok)throw new Error('Upstream error');const data=await response.json() as {users:User[]};if(!Array.isArray(data.users))throw new Error('Invalid upstream response');res.json(groupUsers(data.users));}catch{res.status(502).json({error:'Unable to retrieve users'});}});
app.listen(Number(process.env.PORT??3001),()=>console.log('API listening'));
