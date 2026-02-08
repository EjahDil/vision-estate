import AppShell from "../../components/layout/AppShell";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Button from "../../components/ui/Button";

const Contact = () => (
  <AppShell>
    <section className="mx-auto max-w-2xl space-y-6">
      <h2 className="text-2xl font-semibold">Contact Us</h2>
      <p className="text-sm text-muted">
        Let us know how we can help with immersive viewings, listings, or partnerships.
      </p>
      <Input label="Full Name" placeholder="Enter your full name" />
      <Input label="Email" placeholder="Enter your email" />
      <Textarea label="Message" placeholder="Your message" />
      <Button className="w-40">Send Inquiry</Button>
    </section>
  </AppShell>
);

export default Contact;
