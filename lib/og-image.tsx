import { ImageResponse } from "next/og";

/** Size and type of every Open Graph and Twitter image (see `opengraph-image.tsx` files). */
export const OG_IMAGE_SIZE = { width: 1200, height: 630 };
export const OG_IMAGE_CONTENT_TYPE = "image/png";

/**
 * Renders a share image with a title and a description. Called by the `opengraph-image` and
 * `twitter-image` routes, which Next prerenders at build time.
 */
export function renderOgImage(title: string, description = "") {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "black",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "100px",
        }}
      >
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: "bold",
            color: "white",
          }}
        >
          {title.slice(0, 100)}
        </h1>
        <span
          style={{
            fontSize: "1.5rem",
            color: "#ff6f00",
          }}
        >
          {description.slice(0, 200)}
        </span>
      </div>
    </div>,
    OG_IMAGE_SIZE,
  );
}
