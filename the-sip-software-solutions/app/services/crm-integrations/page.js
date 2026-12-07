import ServicePage, { serviceMetadata } from "../ServicePage";

const title = "CRM Setup in Jackson, MS | Quoted per job";
const pageMetadata = serviceMetadata("crm-integrations");

export const metadata = {
  ...pageMetadata,
  title: { absolute: title },
  openGraph: { ...pageMetadata.openGraph, title },
  twitter: { ...pageMetadata.twitter, title },
};

export default function Page() {
  return <ServicePage slug="crm-integrations" />;
}
