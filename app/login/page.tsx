import { login, signup } from './actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

// Next.js 15 এর সঠিক Page Props টাইপিং
type Props = {
  searchParams: Promise<{ [key: string]: string | undefined }>
}

export default async function LoginPage(props: Props) {
  // প্রমিস সলভ করে মেসেজ বের করে নিচ্ছি
  const searchParams = await props.searchParams
  const message = searchParams?.message

  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-50 dark:bg-zinc-950 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-3xl font-bold tracking-tight">KIITOGRAM</CardTitle>
          <CardDescription>
            Enter your @kiit.ac.in email to join the campus network
          </CardDescription>
        </CardHeader>
        <form>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">KIIT Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="rollno@kiit.ac.in"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
              />
            </div>
            
            {/* এরর বা সাকসেস মেসেজ */}
            {message && (
              <p className="text-sm text-red-500 text-center font-medium bg-red-50 p-2 rounded-md">
                {message}
              </p>
            )}
          </CardContent>
          
          <CardFooter className="flex flex-col gap-2">
            <Button type="submit" formAction={login} className="w-full">
              Sign In
            </Button>
            <Button type="submit" formAction={signup} variant="outline" className="w-full">
              Create Account
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}