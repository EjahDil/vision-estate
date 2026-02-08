import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import RecommendationPanel from "../../components/ai/RecommendationPanel";

const VRConfigurator = () => (
  <AppShell>
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold">VR Scene Configurator</h2>
        <Button variant="accent">New Listing</Button>
      </div>
      <div className="grid gap-6 lg:grid-cols-[2.5fr_1fr]">
        <Card className="p-6">
          <Input placeholder="Search for property" />
          <div className="mt-4 h-72 rounded-xl bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400" />
          <div className="mt-4 flex justify-end">
            <Button>Save Configuration</Button>
          </div>
        </Card>
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-sm font-semibold">Hotspot Configuration</h3>
            <div className="mt-4 space-y-4">
              <Input label="Hotspot Title" placeholder="Living Room" />
              <Input label="Hotspot Description" placeholder="Describe this space" />
              <Button variant="secondary" className="w-full">
                Add Hotspot
              </Button>
            </div>
          </Card>
          <RecommendationPanel
            items={[
              "Suggest panoramic hotspot for ocean view.",
              "Add ambient lighting preset for evening tours.",
              "Highlight AI-predicted buyer favorite room first."
            ]}
          />
        </div>
      </div>
    </section>
  </AppShell>
);

export default VRConfigurator;
