import {
  siDocker,
  siElasticsearch,
  siGitlab,
  siGrafana,
  siHelm,
  siJsonwebtokens,
  siKubernetes,
  siOpenid,
  siOpentelemetry,
  siPrometheus,
  siVault,
} from "simple-icons";
import {
  LogoField,
  type Logo,
} from "@/features/portfolio/components/LogoField";

// 24x24 shapes; holes are wound the other way so a plain fill leaves them open
const LOCK = {
  title: "Lock",
  path: "M4 11h16v11H4zM7 11V8a5 5 0 0 1 10 0v3h-2.6V8a2.4 2.4 0 0 0-4.8 0v3zM12 14.2a1.8 1.8 0 0 0-.9 3.35V20h1.8v-2.45A1.8 1.8 0 0 0 12 14.2z",
};
const KEY = {
  title: "Key",
  path: "M12.3 10.6H23v2.8h-1.6v3.2h-2.6v-3.2h-1.6v2.4h-2.6v-2.4h-2.3a5.5 5.5 0 1 1 0-2.8zM7 9.7a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6z",
};
const SHIELD = {
  title: "Shield",
  path: "M12 1.5l8.5 3.2v6.6c0 5.2-3.5 9.2-8.5 11.2-5-2-8.5-6-8.5-11.2V4.7zM7.2 12.2L11 16l6-6-1.8-1.8-4.2 4.2-2-2z",
};
const HASH = {
  title: "Hash",
  path: "M6.5 2h3.4v20H6.5zM14.1 2h3.4v20h-3.4zM2 6.5h20v3.4H2zM2 14.1h20v3.4H2z",
};
const USER = {
  title: "User",
  path: "M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM2.5 22c0-5 4-8 9.5-8s9.5 3 9.5 8z",
};
const icon = ({ title, path }: Logo): Logo => ({ title, path });

const GLYPHS = {
  cryptography: [LOCK, KEY, HASH, SHIELD],
  "identity-api-security": [
    USER,
    icon(siOpenid),
    KEY,
    icon(siJsonwebtokens),
    SHIELD,
  ],
  "ci-cd": [
    icon(siGitlab),
    icon(siKubernetes),
    icon(siHelm),
    icon(siDocker),
    icon(siVault),
  ],
  "monitoring-observability": [
    icon(siGrafana),
    icon(siElasticsearch),
    icon(siPrometheus),
    icon(siOpentelemetry),
    icon(siKubernetes),
  ],
};

export function HeroGlyphs({ handbook }: { handbook: keyof typeof GLYPHS }) {
  return (
    <div className="glyph-band hero__glyphs">
      <LogoField logos={GLYPHS[handbook]} fine />
    </div>
  );
}
