import { CryptographyHandbook } from "./entries/cryptography/CryptographyHandbook";

interface HandbookContentProps {
  slug: string;
}

export function HandbookContent({ slug }: HandbookContentProps) {
  switch (slug) {
    case "cryptography":
      return <CryptographyHandbook />;
    default:
      return null;
  }
}
