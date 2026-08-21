import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { LogOut, Grid3X3, Trash2 } from 'lucide-react'
import { revalidatePath } from 'next/cache'

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
  const { data: myPosts } = await supabase.from('posts').select('*').eq('user_id', user.id).order('created_at', { ascending: false })

  // Server Action: Logout
  const signOut = async () => {
    'use server'
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/login')
  }

  // Server Action: Delete Post
  const deletePost = async (formData: FormData) => {
    'use server'
    const postId = formData.get('postId') as string
    const imageUrl = formData.get('imageUrl') as string
    const supabase = await createClient()
    
    // স্টোরেজ থেকে ছবি ডিলিট করা
    const fileName = imageUrl.split('/').pop()
    if (fileName) {
      await supabase.storage.from('post_images').remove([fileName])
    }
    // ডাটাবেস থেকে পোস্ট ডিলিট করা
    await supabase.from('posts').delete().eq('id', postId)
    revalidatePath('/profile')
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20">
      {/* Profile Header */}
      <div className="bg-white dark:bg-zinc-900 border-b p-4 pt-8">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 border-2 border-zinc-200">
              <AvatarFallback className="text-2xl font-bold">{profile?.full_name?.[0] || 'K'}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold">{profile?.full_name || 'KIIT Student'}</h2>
              <p className="text-sm text-zinc-500">{user.email}</p>
              <div className="flex gap-4 mt-2 text-sm">
                <span className="font-semibold">{myPosts?.length || 0} <span className="font-normal text-zinc-500">Posts</span></span>
              </div>
            </div>
          </div>
          <form action={signOut}>
            <Button variant="destructive" size="icon" type="submit" title="Logout"><LogOut className="h-5 w-5" /></Button>
          </form>
        </div>
      </div>

      <div className="max-w-xl mx-auto flex justify-center py-2 border-b">
        <Grid3X3 className="h-6 w-6 text-black dark:text-white" />
      </div>

      {/* Image Grid with Delete Button */}
      <div className="max-w-xl mx-auto grid grid-cols-3 gap-1 mt-1">
        {myPosts?.map((post) => (
          <div key={post.id} className="aspect-square bg-zinc-200 overflow-hidden relative group">
            <img src={post.image_url} alt="My post" className="w-full h-full object-cover" />
            
            {/* Delete Button Form */}
            <form action={deletePost} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <input type="hidden" name="postId" value={post.id} />
              <input type="hidden" name="imageUrl" value={post.image_url} />
              <Button size="icon" variant="destructive" type="submit" className="h-8 w-8 rounded-full">
                <Trash2 className="h-4 w-4" />
              </Button>
            </form>
          </div>
        ))}
        {myPosts?.length === 0 && (
          <div className="col-span-3 text-center p-10 text-zinc-500 text-sm">You haven't posted anything yet.</div>
        )}
      </div>
    </div>
  )
}