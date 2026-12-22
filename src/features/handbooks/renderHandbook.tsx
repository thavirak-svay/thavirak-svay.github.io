import { CryptographyHandbook } from "./entries/cryptography/CryptographyHandbook";
import { CiCdHandbook } from "./entries/ci-cd/CiCdHandbook";
import { IdentityApiSecurityHandbook } from "./entries/identity-api-security/IdentityApiSecurityHandbook";
import { MonitoringObservabilityHandbook } from "./entries/observability/MonitoringObservabilityHandbook";

interface HandbookContentProps {
  slug: string;
}

export function HandbookContent({ slug }: HandbookContentProps) {
  switch (slug) {
    case "cryptography":
      return <CryptographyHandbook />;
    case "identity-api-security":
      return <IdentityApiSecurityHandbook />;
    case "ci-cd":
      return <CiCdHandbook />;
    case "observability":
      return <MonitoringObservabilityHandbook />;
    default:
      return null;
  }
}
