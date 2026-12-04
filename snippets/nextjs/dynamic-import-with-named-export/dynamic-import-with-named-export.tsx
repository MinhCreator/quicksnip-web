const MarkdownEditor = dynamic(
  () => import("@/components/Editor").then((mod) => mod.MarkdownEditor),
  { loading: () => <div>Loading editor...</div> },
);
