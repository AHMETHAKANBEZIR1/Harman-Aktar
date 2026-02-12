import { ContactDetails } from "@/components/sections/contact/ContactDetails";
import { WorkingHoursTable } from "@/components/sections/contact/WorkingHoursTable";
import { MapSection } from "@/components/sections/contact/MapSection";

export default function ContactPage() {
  return (
    <div className="space-y-10">
      <ContactDetails />
      <WorkingHoursTable />
      <MapSection />
    </div>
  );
}
