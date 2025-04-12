import { Separator } from '@rn-primitives/dropdown-menu';
import { useRouter } from 'expo-router';
import { Heading,LogOutIcon, HomeIcon } from 'lucide-react-native';
import * as React from 'react';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Button } from '~/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '~/components/ui/dropdown-menu';
import { Text } from '~/components/ui/text';
import { supabase } from '~/lib/supabase';


export default function DD({children}:{children:React.ReactNode}) {
    const router=useRouter()

     const out=async()=>{
              const { error } = await supabase.auth.signOut();
              if (error) {
              console.error('Error signing out:', error);
              } else {
                      // Update your app state as needed to reflect that the user is now signed out.
                      console.log('Signed out successfully!');
              }
          }

  return (
      <DropdownMenu className="">
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="lg" className="rounded-full">
          {children}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent  className='w-64 native:w-72 bg-green-600  opacity-85 pl-5 mr-10'>
              <DropdownMenuLabel className="font-lalezar text-center text-slate-100 border-b-2 border-b-slate-100 my-5" ><Text className="text-2xl">My Account</Text></DropdownMenuLabel>
          <DropdownMenuSeparator />
         
            <DropdownMenuItem>
            <Button className="w-full pt-4  justify-center" variant="super" size="lg" onPress={()=>{router.push('./registration/signUp')}}> <HomeIcon size={20} fill={"white"} /><Text className=" text-slate-100 font-lalezar" >Profile</Text></Button>
            </DropdownMenuItem>
            
          <DropdownMenuSeparator />
          <DropdownMenuItem>
          <Button className="w-full pt-4  justify-center my-5" variant="danger" size="lg" onPress={()=>{out()}}><LogOutIcon size={18} fill={"white"}/><Text className=" text-white font-lalezar" >Log Out</Text></Button>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
  );
}