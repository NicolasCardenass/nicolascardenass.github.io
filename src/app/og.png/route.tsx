import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary } from "@/lib/i18n";
import { ogImage } from "@/lib/og";
import { feederProjects, projects, type ProjectStatus } from "@/lib/projects";
import { site } from "@/lib/site";
import { colorToken } from "@/lib/tokens";

export const dynamic = "force-static";

const margin = 64;
const barWidth = ogImage.width - 2 * margin;

/** The image library reads neither woff2 nor variable fonts, so it uses static cuts of Archivo. */
function font(name: string) {
  return readFile(join(process.cwd(), "src/app/og.png/fonts", `${name}.ttf`));
}

const solid = (color: string) => `linear-gradient(${color}, ${color})`;

/** Wire after an open breaker: dashes of 6px, for a project that is still planned. */
const dashes = (color: string) =>
  `repeating-linear-gradient(to bottom, ${color} 0px, ${color} 6px, transparent 6px, transparent 12px)`;

/** Breaker of the busbar: full, half or empty, like the one on the home page. */
function Breaker({
  status,
  color,
  ground,
}: {
  status: ProjectStatus;
  color: string;
  ground: string;
}) {
  const filled = { completed: 14, "in-progress": 7, planned: 0 }[status];
  return (
    <div
      style={{
        width: 22,
        height: 22,
        display: "flex",
        alignItems: "flex-end",
        border: `4px solid ${color}`,
        background: ground,
      }}
    >
      <div style={{ width: "100%", height: filled, background: color }} />
    </div>
  );
}

/**
 * Social preview image, rendered once at build time from the same project data and colors as the
 * page. Served as a real `.png` file so static hosts like GitHub Pages send the right Content-Type.
 */
export async function GET() {
  const color = (name: string) => colorToken(name).dark;
  const feeders = feederProjects(projects);
  const { status: statusLabels } = getDictionary("en").projects;
  const [expandedBold, semibold, regular] = await Promise.all([
    font("archivo-expanded-bold"),
    font("archivo-semibold"),
    font("archivo-regular"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: margin,
        background: color("ground"),
        color: color("ink"),
        fontFamily: "Archivo",
        fontSize: 32,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontWeight: 600 }}>{site.role}</div>
        <div style={{ color: color("muted"), marginTop: 8 }}>{new URL(site.url).hostname}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontFamily: "Archivo Expanded",
            fontSize: barWidth * 0.0983,
            letterSpacing: "-0.025em",
            lineHeight: 1,
            marginLeft: -8,
          }}
        >
          {site.name}
        </div>
        <div style={{ height: 12, background: color("ink") }} />
        <div style={{ display: "flex" }}>
          {feeders.map(({ slug, title, status }) => (
            <div
              key={slug}
              style={{
                width: barWidth / feeders.length,
                display: "flex",
                flexDirection: "column",
                paddingRight: 12,
                fontSize: 18,
                lineHeight: 1.25,
              }}
            >
              <div
                style={{
                  width: 4,
                  height: 40,
                  marginLeft: 9,
                  background: color(`accent-${slug}`),
                }}
              />
              <Breaker status={status} color={color(`accent-${slug}`)} ground={color("ground")} />
              <div
                style={{
                  width: 4,
                  height: 24,
                  marginLeft: 9,
                  backgroundImage:
                    status === "planned"
                      ? dashes(color(`accent-${slug}`))
                      : solid(color(`accent-${slug}`)),
                }}
              />
              <div style={{ fontWeight: 600, marginTop: 10 }}>{title}</div>
              <div style={{ color: color("muted") }}>{statusLabels[status]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    {
      width: ogImage.width,
      height: ogImage.height,
      fonts: [
        { name: "Archivo Expanded", data: expandedBold, weight: 700 },
        { name: "Archivo", data: semibold, weight: 600 },
        { name: "Archivo", data: regular, weight: 400 },
      ],
    },
  );
}
