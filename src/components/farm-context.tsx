import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { User } from '@supabase/supabase-js';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
const FarmContext = createContext<{ user: User | null; ready: boolean }>({ user:null, ready:false });
export function FarmProvider({ children }: { children:ReactNode }) {
 const [user,setUser]=useState<User|null>(null); const [ready,setReady]=useState(false); const qc=useQueryClient(); const router=useRouter();
 useEffect(()=> { let active=true; supabase.auth.getUser().then(({data})=>{if(active){setUser(data.user);setReady(true);}}); const {data}=supabase.auth.onAuthStateChange((event,session)=>{ if(event==='SIGNED_IN'||event==='SIGNED_OUT'||event==='USER_UPDATED'){setUser(session?.user??null);setReady(true);router.invalidate();if(event!=='SIGNED_OUT')qc.invalidateQueries();else qc.clear();} }); return()=>{active=false;data.subscription.unsubscribe();}; },[qc,router]);
 return <FarmContext.Provider value={{user,ready}}>{children}</FarmContext.Provider>;
}
export const useFarm=()=>useContext(FarmContext);
export function useFarmData() {
 const {user}=useFarm();
 return useQuery({queryKey:['farm',user?.id], enabled:!!user, queryFn:async()=>{
  const [profile,role,crops,tasks,bookings]=await Promise.all([supabase.from('profiles').select('*').single(),supabase.from('user_roles').select('role').single(),supabase.from('crops').select('*').order('created_at',{ascending:false}),supabase.from('tasks').select('*').order('due_on'),supabase.from('bookings').select('*,listings(title,unit)').order('created_at',{ascending:false})]);
  for(const result of [profile,role,crops,tasks,bookings]) if(result.error)throw result.error;
  return {profile:profile.data,role:role.data?.role,crops:crops.data??[],tasks:tasks.data??[],bookings:bookings.data??[]};
 }});
}