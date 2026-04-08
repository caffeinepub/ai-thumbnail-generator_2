import type { backendInterface, GenerateResult, GetResult, TransformationOutput, Category, Style, _ImmutableObjectStorageRefillInformation, _ImmutableObjectStorageRefillResult, _ImmutableObjectStorageCreateCertificateResult } from "../backend";

export const mockBackend: backendInterface = {
  generateThumbnail: async (_req) => {
    await new Promise((r) => setTimeout(r, 1500));
    const result: GenerateResult = {
      __kind__: "ok",
      ok: {
        id: BigInt(1),
        title: "10 AI Tools That Will Blow Your Mind in 2025",
        createdAt: BigInt(Date.now()),
        style: "bold" as unknown as Style,
        category: "tech" as unknown as Category,
        imageUrl: "https://placehold.co/1280x720/1a1a1a/ff0000?text=AI+Thumbnail+Preview",
      },
    };
    return result;
  },
  getThumbnail: async (_id) => {
    const result: GetResult = {
      __kind__: "ok",
      ok: {
        id: BigInt(1),
        title: "10 AI Tools That Will Blow Your Mind in 2025",
        createdAt: BigInt(Date.now()),
        style: "bold" as unknown as Style,
        category: "tech" as unknown as Category,
        imageUrl: "https://placehold.co/1280x720/1a1a1a/ff0000?text=AI+Thumbnail+Preview",
      },
    };
    return result;
  },
  listThumbnails: async () => [],
  setReplicateApiKey: async (_key) => {},
  transform: async (_input) => {
    const result: TransformationOutput = {
      status: BigInt(200),
      body: new Uint8Array(),
      headers: [],
    };
    return result;
  },
  _immutableObjectStorageBlobsAreLive: async (_hashes) => [],
  _immutableObjectStorageBlobsToDelete: async () => [],
  _immutableObjectStorageConfirmBlobDeletion: async (_blobs) => {},
  _immutableObjectStorageCreateCertificate: async (_blobHash): Promise<_ImmutableObjectStorageCreateCertificateResult> => ({
    blob_hash: "",
    method: "",
  }),
  _immutableObjectStorageRefillCashier: async (_info): Promise<_ImmutableObjectStorageRefillResult> => ({
    success: undefined,
    topped_up_amount: undefined,
  }),
  _immutableObjectStorageUpdateGatewayPrincipals: async () => {},
};
