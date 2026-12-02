export default function Image({ loading = "lazy", ...props }) {
  return <img loading={loading} {...props} />;
}
