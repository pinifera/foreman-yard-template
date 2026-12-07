// The yard's signup adapter: how a test user gets into this product. Until the product has
// accounts, it returns an anonymous session.
export default async function signup({ baseUrl }) {
  return { baseUrl, user: "anonymous" };
}
