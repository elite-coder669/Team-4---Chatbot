import { SignInButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";

export default async function WelcomePage() {
  const { userId } = await auth();

  // If already logged in, skip the welcome page and go to chat
  if (userId) {
    redirect("/chat");
  }

  return (
    <div className="flex min-h-screen bg-white text-black">
      {/* Left Side: Login Form Area */}
      <div className="w-full lg:w-1/2 flex flex-col p-12 justify-center">
        <div className="max-w-md mx-auto w-full">
          <div className="flex items-center gap-2 mb-12">
            <div className="w-6 h-6 bg-indigo-600 rounded-sm" /> 
            <span className="font-bold text-xl text-zinc-800">Emotion Chatbot AI</span>
          </div>

          <h1 className="text-4xl font-bold mb-2">Welcome back</h1>
          <p className="text-zinc-500 mb-8">Please enter your details.</p>

          <div className="space-y-4">
            {/* Clerk's SignInButton wraps your custom styled button */}
            <SignInButton mode="modal" fallbackRedirectUrl="/chat">
              <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-12 rounded-lg">
                Sign In to Chat
              </Button>
            </SignInButton>

            <Button variant="outline" className="w-full h-12 rounded-lg flex gap-2">
              <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-5 h-5" alt="G" />
              Sign in with Google
            </Button>
          </div>

          <p className="mt-8 text-center text-sm text-zinc-500">
            Don't have an account? <span className="text-indigo-600 font-semibold cursor-pointer">Sign up</span>
          </p>
        </div>
      </div>

      {/* Right Side: Visual/Illustration */}
      <div className="hidden lg:flex w-1/2 bg-indigo-400 items-center justify-center p-12">
        <div className="relative w-full max-w-lg aspect-square bg-indigo-300 rounded-3xl flex items-center justify-center overflow-hidden">
           {/* You can place an <img> here for the illustration in your screenshot */}
           <div className="text-white text-9xl opacity-50 font-bold">OK</div>
        </div>
      </div>
    </div>
  );
}