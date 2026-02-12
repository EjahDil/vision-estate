import AppShell from "../../components/layout/AppShell";
import SectionHeader from "../../components/sections/SectionHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useNavigate } from "react-router-dom";

const About = () => {

  const navigate = useNavigate();
  
  return (

  <AppShell>
    <section className="space-y-8">
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div
          className="h-72 bg-cover bg-center"
          style={{
            backgroundImage:"url(/images/aboutImage.jpg)"
          }}
        />
      </div>

      <SectionHeader title="Revolutionizing Real Estate Search in Senegal" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold">Our Vision</h3>
          <p className="mt-3 text-sm text-muted">
            We believe the future of real estate lies in trust and transparency. 
            Vision Estates transforms how properties are discovered, verified, and rented in Senegal.
            Eliminate rental fraud and restore trust for tenants through systematic verification of every property.
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-semibold">The VR Experience</h3>
          <p className="mt-3 text-sm text-muted">
            Step inside curated properties from anywhere in the world. Our platform combines cinematic visuals with real
            time agent intelligence. Explore certified properties across Senegal from anywhere. Our platform combines immersive virtual tours, physical verification of every property, and artificial intelligence to deliver an unparalleled search experience.
              Every property is inspected, professionally photographed, and guaranteed 
            100% accurate.
          </p>
        </Card>
      </div>
      <SectionHeader title="Meet the Team" />
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { name: "NJINGA MORELLE", role: "CEO", img: "/team/morelle.jpeg" },
          { name: "SOULEMANE", role: "Community Manager & Real Estate Expert", img: "/team/soulemene.jpeg" },
          { name: "CHEMEGNIE CLARISSE", role: "Lead Architect & Community Manager", img: "/team/clarrisee.jpeg" },
          { name: "MALAMINE", role: "Security Operation Manager", img: "/team/malamine.jpeg" },
          { name: "TSEMO DANIELLE", role: "DevOps & AI Architect", img: "/team/daneille.jpeg" }
        ].map((person) => (
          <Card key={person.name} className="p-6 text-center">
            <div className="mx-auto h-20 w-20 mb-4">
              <img 
                src={person.img} 
                alt={person.name} 
                className="h-full w-full rounded-full object-cover shadow-sm border border-border"
                onError={(e) => { 
                  const target = e.target as HTMLImageElement; 
                  target.src = "https://ui-avatars.com/api/?name=" + person.name;
                }}
              />
            </div>
            <p className="mt-4 font-semibold">{person.name}</p>
            <p className="text-sm text-muted">{person.role}</p>
          </Card>
        ))}
      </div>
      <div className="flex justify-center">
        <Button
      variant="accent"
      onClick={() => navigate("/contact")}
    >
      Join the Future of Real Estate
    </Button>
      </div>
    </section>
  </AppShell>
);
}

export default About;