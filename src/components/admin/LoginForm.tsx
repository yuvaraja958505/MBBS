import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Lock, User, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const loginSchema = z.object({
  username: z.string().min(3, { message: "Username must be at least 3 characters." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function AdminLoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues) {
    setIsLoading(true);
    try {
      console.log("Attempting login at:", "/admin/login.php");
      const response = await fetch("/admin/login.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      console.log("Response status:", response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Server error response:", errorText);
        throw new Error(`Server returned status ${response.status}: ${errorText.substring(0, 100)}`);
      }

      const data = await response.json();

      if (data.success) {
        toast.success(data.message || "Login successful! Redirecting...");
        
        // Handle successful login: save to localStorage to satisfy auth check in routes/admin.tsx
        localStorage.setItem("admin_user", JSON.stringify(data.user));
        
        console.log("User logged in:", data.user);
        setTimeout(() => {
          // Redirect to the dashboard
          window.location.href = "/admin/dashboard";
        }, 1500);
      } else {
        toast.error(data.message || "Login failed. Please check your credentials.");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      toast.error(error.message || "An error occurred during login. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md overflow-hidden border-2 border-gold/20 bg-card/80 backdrop-blur-xl shadow-elegant animate-fade-up">
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gold-gradient" />
      <CardHeader className="space-y-1 text-center pt-8">
        <div className="mx-auto bg-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 border border-gold/30">
          <Lock className="w-8 h-8 text-gold" />
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight text-primary">Admin Access</CardTitle>
        <CardDescription className="text-muted-foreground">
          Enter your credentials to access the management portal
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-primary/80 font-semibold">Username</FormLabel>
                  <FormControl>
                    <div className="relative group">
                      <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-gold" />
                      <Input
                        placeholder="admin"
                        className="pl-10 h-11 border-primary/10 focus-visible:ring-gold focus-visible:border-gold transition-all"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel className="text-primary/80 font-semibold">Password</FormLabel>
                    <button type="button" className="text-xs text-gold hover:underline font-medium">Forgot Password?</button>
                  </div>
                  <FormControl>
                    <div className="relative group">
                      <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-gold" />
                      <Input
                        type={showPassword ? "text" : "password"}
                        className="pl-10 pr-10 h-11 border-primary/10 focus-visible:ring-gold focus-visible:border-gold transition-all"
                        {...field}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-muted-foreground hover:text-primary transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg shadow-gold transition-all active:scale-[0.98]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
