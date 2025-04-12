import { useState, useEffect } from 'react'
import { supabase } from '~/lib/supabase'
import { StyleSheet, View, Alert, Image,  } from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { CloudUploadIcon, ImageIcon, Upload } from 'lucide-react-native'
import {Button} from '~/components/ui/button'


interface Props {
    size: number
    url: string | null
    onUpload: (filePath: string) => void
  }
const Avatar = ({size,url,onUpload}:Props) => {
    const [uploading, setUploading] = useState(false)
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
    const avatarSize = { height: size, width: size }
    

    const downloadImage=async(path:string)=>{
        try{
            const { data, error } = await supabase.storage.from('avatars').download(path)
            if (error) {
                throw error
              }
            const fr = new FileReader()
            fr.readAsDataURL(data)
            fr.onload = () => {
                setAvatarUrl(fr.result as string)
              }
        }catch (error) {
            if (error instanceof Error) {
              console.log('Error downloading image: ', error.message)
            }  
        }
    }

     const uploadAvatar=async() =>{
        setUploading(true)
        try{
            const result=await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images, // Restrict to only images
                allowsMultipleSelection: false, // Can only select one image
                allowsEditing: true, // Allows the user to crop / rotate their photo before uploading it
                quality: 1,
                exif: false, // We don't want nor need that data.
            })

            if(result.canceled ||!result.assets ||  result.assets.length === 0){
                console.log('User cancelled image picker.')
                return
            }
            const image = result.assets[0]
            console.log('Got image', image)


            if (!image.uri) {
                throw new Error('No image uri!') // Realistically, this should never happen, but just in case...
              }


            const arrayBuffer=await fetch(image.uri).then((res)=>res.arrayBuffer())

            const fileExt = image.uri?.split('.').pop()?.toLowerCase() ?? 'jpeg'
            const path = `${Date.now()}.${fileExt}`
            const {  data, error: uploadError } = await supabase.storage.from('avatars').upload(path, arrayBuffer, {contentType: image.mimeType ?? 'image/jpeg'})
            if (uploadError) { throw uploadError }
            onUpload(data.path)
        }catch (error) {
            if (error instanceof Error) {
              Alert.alert(error.message)
            } else {
              throw error
            }
          } finally {
            setUploading(false)
          }
        }


        useEffect(() => {
            if (url) downloadImage(url)
          }, [url])

    return (
        <View>
      {avatarUrl ? (
        <Image
          source={{ uri: avatarUrl }}
          accessibilityLabel="Avatar"
          style={[avatarSize, styles.avatar, styles.image]}
        />
      ) : (
        <View style={[avatarSize, styles.avatar]} className="border-2 mx-auto items-center justify-center border-green-500 shadow-md shadow-stone-200" ><View>
        <Button
            variant="ghost"
          className="mx-auto rounded-full w-[50px] h-[50px] p-4"
          onPress={uploadAvatar}
          disabled={uploading}
        >{uploading ? 'Uploading...' : <CloudUploadIcon fillOpacity={50} fill={'green'} size={80}/>}</Button>
      </View></View>
      )}
     
    </View>
    );
}

const styles = StyleSheet.create({
    avatar: {
      borderRadius: 5,
      overflow: 'hidden',
      maxWidth: '100%',
    },
    image: {
      objectFit: 'cover',
      paddingTop: 0,
      marginHorizontal: 'auto',
      borderRadius: 100,
    },
    noImage: {
     
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: 'rgb(200, 200, 200)',
      borderRadius: 10,
      marginHorizontal: 'auto',
      justifyContent: 'center',
    },
  })

export default Avatar;
