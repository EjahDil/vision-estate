import AppShell from "../../components/layout/AppShell";
import SectionHeader from "../../components/sections/SectionHeader";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

const VRGallery = () => (
  <AppShell>
    <section className="space-y-6">
      <SectionHeader title="VR Scene Configurator" subtitle="Compose immersive experiences for curated listings." />
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card className="p-6">
          <Input placeholder="Search for property" />
          <div className="mt-4 h-72 rounded-xl bg-gradient-to-br from-emerald-100 via-sky-200 to-blue-300" />
          <div className="mt-4 flex items-center justify-between">
            <Button variant="outline" size="sm">VR</Button>
            <Button variant="primary" size="sm">Save Configuration</Button>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-4 text-sm font-semibold">
            <span className="border-b-2 border-primary pb-2">Hotspots</span>
            <span className="text-muted">Lighting</span>
            <span className="text-muted">Atmosphere</span>
          </div>
          <div className="mt-6 space-y-4">
            <Input label="Hotspot Title" placeholder="Ocean View" />
            <Input label="Hotspot Description" placeholder="Describe the view" />
            <Input label="Image URL (Optional)" placeholder="https://" />
            <Button className="w-full" variant="secondary">Add Hotspot</Button>
          </div>
        </Card>
      </div>
    </section>
  </AppShell>
);

export default VRGallery;
