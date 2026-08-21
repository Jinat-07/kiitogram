import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { Button } from '@/components/ui/button'
import { Card, CardFooter, CardHeader } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react'
import { LikeButton } from '../components/ui/LikeButton'
import Link from 'next/link'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // পোস্টের সাথে প্রোফাইল এবং লাইক কাউন্ট ফেচ করা হচ্ছে
  const { data: posts } = await supabase
    .from('posts')
    .select('*, profiles(full_name), likes(user_id)')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20 pt-4">
      <div className="container flex h-14 max-w-xl mx-auto px-4 items-center justify-between mb-4">
        <h1 className="text-2xl font-extrabold tracking-tight italic">KIITOGRAM</h1>
      </div>

      <main className="container max-w-xl mx-auto px-4 space-y-6">
        {posts?.length === 0 && (
          <div className="text-center p-10 text-zinc-500">No posts yet. Be the first to post!</div>
        )}

        {posts?.map((post: any) => {
          // চেক করা হচ্ছে কারেন্ট ইউজার লাইক দিয়েছে কি না
          const isLikedByMe = post.likes.some((like: any) => like.user_id === user.id)
          
          return (
            <Card key={post.id} className="border-zinc-200 shadow-sm rounded-none sm:rounded-xl">
              <CardHeader className="flex flex-row items-center p-3 space-y-0 gap-3">
                <Avatar className="h-8 w-8"><AvatarFallback>{post.profiles?.full_name?.[0] || 'K'}</AvatarFallback></Avatar>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{post.profiles?.full_name || 'KIITian'}</p>
                </div>
                <Button variant="ghost" size="icon"><MoreHorizontal className="h-5 w-5" /></Button>
              </CardHeader>

              <div className="w-full aspect-square bg-zinc-100 overflow-hidden">
                <img src={post.image_url} alt="Post" className="w-full h-full object-cover" />
              </div>

              <LikeButton postId={post.id} initialLikes={post.likes.length} isLikedInitially={isLikedByMe} userId={user.id} />

<Link href={`/post/${post.id}`}>
  <MessageCircle className="h-6 w-6 cursor-pointer hover:text-zinc-500" />
</Link>

<Send className="h-6 w-6 cursor-pointer hover:text-zinc-500" />

              <CardFooter className="flex flex-col items-start p-3 gap-3">
                <div className="flex justify-between w-full">
                  <div className="flex gap-4">
                    {/* এখানে আমাদের বানানো নতুন Like Button */}
                    <LikeButton 
                      postId={post.id} 
                      initialLikes={post.likes.length} 
                      isLikedInitially={isLikedByMe}
                      userId={user.id}
                    />
                    <MessageCircle className="h-6 w-6 cursor-pointer hover:text-zinc-500" />
                    <Send className="h-6 w-6 cursor-pointer hover:text-zinc-500" />
                  </div>
                  <Bookmark className="h-6 w-6 cursor-pointer hover:text-zinc-500" />
                </div>
                <div className="text-sm">
                  <span className="font-semibold mr-2">{post.profiles?.full_name}</span>
                  {post.caption}
                </div>
              </CardFooter>
            </Card>
          )
        })}
      </main>
    </div>
  )
}