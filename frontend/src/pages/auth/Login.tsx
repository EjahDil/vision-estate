import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

const Login = () => (
  <AuthLayout
    imageUrl="https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80"
    heading="Welcome back"
    subtitle="Sign in to access immersive listings and your saved properties."
  >
    <Input label="Email" placeholder="Enter your email" />
    <Input label="Password" placeholder="Enter your password" type="password" />
    <div className="text-xs text-primary">Forgot Password?</div>
    <Button className="w-full">Sign In</Button>
    <p className="text-xs text-muted">About · Careers · Press · Terms · Privacy</p>
  </AuthLayout>
);

export default Login;
