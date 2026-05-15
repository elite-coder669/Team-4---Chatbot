import { auth } from "@clerk/nextjs/server";
import { SignInButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import ChatInterface from "./chatinterface"; // We'll define this below or in a separate file

export default async function ChatPage() {
  const { userId } = await auth();

  // CASE 1: USER IS LOGGED IN -> Show the Chat UI
  if (userId) {
    return <ChatInterface />;
  }

  // CASE 2: USER IS LOGGED OUT -> Show the Welcome/Login Page from your image
  return (
    <div className="flex min-h-screen bg-white text-black font-sans">
      {/* Left Side: Login Form Area */}
      <div className="w-full lg:w-1/2 flex flex-col p-8 lg:p-24 justify-center">
        <div className="max-w-md mx-auto w-full">
          {/* Logo Section */}
          <div className="flex items-center gap-2 mb-16">
            <div className="grid grid-cols-2 gap-0.5 w-6 h-6">
              <div className="bg-indigo-600 rounded-sm" />
              <div className="bg-indigo-400 rounded-sm" />
              <div className="bg-indigo-300 rounded-sm" />
              <div className="bg-indigo-500 rounded-sm" />
            </div>
            <span className="font-bold text-xl tracking-tight text-zinc-900">TheCubeFactory</span>
          </div>

          <h1 className="text-4xl font-bold mb-3">Welcome back</h1>
          <p className="text-zinc-500 mb-10 text-lg">Please login to access the chat.</p>

          <div className="space-y-4">
            {/* The Login Button */}
            <SignInButton mode="modal">
              <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-12 rounded-xl text-md font-medium shadow-lg shadow-indigo-100 transition-all">
                Sign In
              </Button>
            </SignInButton>

            <Button variant="outline" className="w-full h-12 rounded-xl border-zinc-200 flex gap-3 hover:bg-zinc-50 transition-all text-zinc-600">
              <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-5 h-5" alt="Google" />
              Sign in with Google
            </Button>
          </div>

          <p className="mt-10 text-center text-zinc-500">
            Don't have an account?{" "}
            <span className="text-indigo-600 font-semibold hover:underline cursor-pointer">Sign up</span>
          </p>
        </div>
      </div>

      {/* Right Side: The Purple Illustration Panel */}
      <div className="hidden lg:flex w-1/2 bg-[#A594F9] items-center justify-center p-12">
        <div className="relative w-full max-w-lg aspect-[4/5] bg-[#C4B5FD] rounded-[40px] shadow-2xl flex items-center justify-center overflow-hidden border-[12px] border-white/20">
           {/* Abstract background glow */}
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 bg-white/20 rounded-full blur-3xl animate-pulse" />
           </div>
           
           {/* Content inside the purple box */}
           <div className="relative z-10 text-white text-center p-8">
              <div className="text-9xl mb-6 drop-shadow-2xl">👌</div>
              <h2 className="text-4xl font-bold tracking-tight">The future is cubic.</h2>
              <p className="mt-4 text-white/90 text-lg font-light">
                Connect with our AI and start building your next big idea.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}