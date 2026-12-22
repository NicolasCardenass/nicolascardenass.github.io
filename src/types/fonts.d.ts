/** Font files are emitted by the bundler; importing one gives its URL. */
declare module "*.woff2" {
  const url: string;
  export default url;
}
