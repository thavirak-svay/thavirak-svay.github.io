import { CryptographyHandbook } from "./entries/cryptography/CryptographyHandbook";
import { IdentityApiSecurityHandbook } from "./entries/identity-api-security/IdentityApiSecurityHandbook";

interface HandbookContentProps {
  slug: string;
}

export function HandbookContent({ slug }: HandbookContentProps) {
  switch (slug) {
    case "cryptography":
      return <CryptographyHandbook />;
    case "identity-api-security":
      return <IdentityApiSecurityHandbook />;
    default:
      return null;
  }
}
