import { Play } from 'lucide-react-native';
import { Button } from '~/components/ui/buttton';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from '~/components/ui/card';
  import { Text } from '~/components/ui/text';

  
  
  export default function CourseCard({title,onPress}:{title:string, onPress:()=>void}) {
    return (
        <Card className=' max-w-sm border-2 w-[300px] bg-green-500 border-green-300 items-center fixed opacity-95'>
          <CardHeader>
            <CardTitle className="text-[#fff]">{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <Button onPress={()=>{console.log("hey")}}  size="lg"><Play size={20} fill={'white'}/><Text>heyy</Text></Button>
          </CardContent>
        </Card>
    );
  }