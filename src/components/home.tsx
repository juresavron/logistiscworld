import { type DirectorySearch, type searchCompanies } from "../domain/search";
import { Directory } from "./directory";
import { BuyerGuide } from "./buyer-guide";
import { LatestGuides } from "./blog";
import { DiscoveryLinks } from "./discovery";
import { useEdition } from "./edition";

export function Home({ result, onChange }: {
  result: ReturnType<typeof searchCompanies>;
  onChange: (patch: Partial<DirectorySearch>) => void;
}) {
  const { t } = useEdition();
  return <>
    <Directory
      referralSource={{placement:"homepage",content:"featured"}}
      result={result}
      onChange={onChange}
      title={<>{t("Freight forwarders") + " "}<em>{t("in Slovenia.")}</em></>}
      subtitle={t("Compare logistics companies in Slovenia by service and local office. Find a provider for your shipment and contact the company directly.")}
    />
    <BuyerGuide/>
    <DiscoveryLinks/>
    <LatestGuides/>
  </>;
}
