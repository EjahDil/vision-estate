import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";

const Register = () => (
  <AuthLayout
    imageUrl="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
    heading="Create your account"
    subtitle="Join Vision Estates to explore luxury properties and immersive experiences."
  >
    <Input label="Full Name" placeholder="Enter your full name" />
    <Input label="Email" placeholder="Enter your email" />
    <Input label="Phone Number" placeholder="Enter your phone number" />
    <Input label="Password" placeholder="Enter your password" type="password" />
    <Card className="flex items-center justify-between p-2">
      <button className="flex-1 rounded-md bg-surface py-2 text-sm font-semibold">Buyer</button>
      <button className="flex-1 rounded-md py-2 text-sm text-muted">Agent</button>
    </Card>
    <Button className="w-full" variant="primary">Create Account</Button>
    <p className="text-xs text-muted">Already have an account? Log in</p>
  </AuthLayout>
);

export default Register;
