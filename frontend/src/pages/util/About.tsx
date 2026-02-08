import AppShell from "../../components/layout/AppShell";
import SectionHeader from "../../components/sections/SectionHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

const About = () => (
  <AppShell>
    <section className="space-y-8">
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div
          className="h-72 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80)"
          }}
        />
      </div>
      <SectionHeader title="Redefining Luxury Through Immersion" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold">Our Vision</h3>
          <p className="mt-3 text-sm text-muted">
            We believe the future of real estate lives in immersive experiences. Vision Estates transforms how luxury
            properties are discovered, verified, and experienced.
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-semibold">The VR Experience</h3>
          <p className="mt-3 text-sm text-muted">
            Step inside curated properties from anywhere in the world. Our platform combines cinematic visuals with real
            time agent intelligence.
          </p>
        </Card>
      </div>
      <SectionHeader title="Meet the Team" />
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { name: "Ethan Carter", role: "CEO" },
          { name: "Olivia Bennett", role: "Head of Design" },
          { name: "Noah Thompson", role: "Lead Architect" }
        ].map((person) => (
          <Card key={person.name} className="p-6 text-center">
            <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-primary/30 to-accent/40" />
            <p className="mt-4 font-semibold">{person.name}</p>
            <p className="text-sm text-muted">{person.role}</p>
          </Card>
        ))}
      </div>
      <div className="flex justify-center">
        <Button variant="accent">Join the Future of Real Estate</Button>
      </div>
    </section>
  </AppShell>
);

export default About;
