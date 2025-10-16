import { TinaNodeBackend, LocalBackendAuthProvider } from "@tinacms/datalayer";
import { TinaCloudBackendAuthProvider } from "@tinacms/auth";
import databaseClient from "../../../../../tina/__generated__/databaseClient";

const isLocal = process.env.TINA_PUBLIC_IS_LOCAL === "true";

const handler = TinaNodeBackend({
  authProvider: isLocal
    ? LocalBackendAuthProvider()
    : TinaCloudBackendAuthProvider(),
  databaseClient,
});

export const GET = async (req: Request) => {
  return handler(req);
};

export const POST = async (req: Request) => {
  return handler(req);
};
