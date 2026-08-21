import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default async function CreatePostPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Server Action: ছবি আপলোড ও ডাটাবেসে সেভ করার লজিক
  const uploadPost = async (formData: FormData) => {
    'use server'
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const file = formData.get('image') as File
    const caption = formData.get('caption') as string

    if (!file || file.size === 0) return

    try {
      // ১. Supabase Storage-এ ছবি আপলোড করা
      const fileExt = file.name.split('.').pop()
      const fileName = `${user.id}-${Math.random()}.${fileExt}`
      
      const { error: uploadError } = await supabase.storage
        .from('post_images')
        .upload(fileName, file)

      if (uploadError) throw uploadError

      // ২. আপলোড করা ছবির Public URL বের করা
      const { data: { publicUrl } } = supabase.storage
        .from('post_images')
        .getPublicUrl(fileName)

      // ৩. Database-এর posts টেবিলে ক্যাপশন ও লিংক সেভ করা
      const { error: dbError } = await supabase.from('posts').insert({
        user_id: user.id,
        caption: caption,
        image_url: publicUrl
      })

      if (dbError) throw dbError

    } catch (error) {
      console.error("Error uploading post:", error)
      return
    }

    // কাজ শেষ হলে হোম পেজে (ফিডে) পাঠিয়ে দেওয়া
    redirect('/')
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-4 flex flex-col items-center pt-20">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Create New Post</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={uploadPost} className="space-y-6">
            
            <div className="space-y-2">
              <Label htmlFor="image">Select Photo</Label>
              <Input id="image" name="image" type="file" accept="image/*" required className="cursor-pointer" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="caption">Caption</Label>
              <Input id="caption" name="caption" placeholder="Write a catchy caption..." required />
            </div>

            <div className="flex gap-3 pt-4">
              <Link href="/" className="w-1/2">
                <Button variant="outline" className="w-full">Cancel</Button>
              </Link>
              <Button type="submit" className="w-1/2">Post Now 🚀</Button>
            </div>

          </form>
        </CardContent>
      </Card>
    </div>
  )
}