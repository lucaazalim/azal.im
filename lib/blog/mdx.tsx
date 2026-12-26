import LoadingImage from "@/app/_components/LoadingImage";
import * as tableComponents from "@/app/_components/ui/table";
import { evaluate } from "next-mdx-remote-client/rsc";
import Link from "next/link";
import { ComponentProps, ReactElement } from "react";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeUnwrapImages from "rehype-unwrap-images";
import { createHeading, extractHeadings, PostHeading } from "./headings";
import { PostMetadata, postMetadataSchema } from "./posts";

function CustomLink({ href, ...props }: ComponentProps<"a">) {
  if (href?.startsWith("/") || href?.startsWith("#")) {
    return (
      <Link href={href} {...props}>
        {props.children}
      </Link>
    );
  }

  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

type CustomImageProps = Pick<ComponentProps<"img">, "src" | "alt" | "title">;

function CustomImage({ src, alt = "", ...props }: CustomImageProps) {
  if (typeof src !== "string") return null;

  const className = "";
  let image: ReactElement;

  if (src.startsWith("http")) {
    // eslint-disable-next-line @next/next/no-img-element
    image = <img src={src} alt={alt} className={className} {...props} />;
  } else {
    image = (
      <LoadingImage
        src={src}
        width={650}
        height={650}
        alt={alt}
        className={className}
        {...props}
      />
    );
  }

  return (
    <figure>
      {image}
      {alt && (
        <figcaption className="text-muted-foreground text-center text-sm">
          {alt}
        </figcaption>
      )}
    </figure>
  );
}

const components = {
  h1: createHeading(2),
  h2: createHeading(3),
  h3: createHeading(4),
  h4: createHeading(5),
  h5: createHeading(6),
  h6: createHeading(7),
  img: CustomImage,
  a: CustomLink,
  ...tableComponents,
};

export default async function parseMDX(source: string): Promise<{
  content: ReactElement;
  metadata: PostMetadata;
  headings: PostHeading[];
}> {
  const { content, frontmatter } = await evaluate<PostMetadata>({
    source,
    options: {
      mdxOptions: {
        remarkPlugins: [],
        rehypePlugins: [rehypeUnwrapImages, rehypePrettyCode],
      },
      parseFrontmatter: true,
    },
    components,
  });

  const headings = extractHeadings(source);

  return {
    content,
    metadata: postMetadataSchema.parse(frontmatter),
    headings,
  };
}
