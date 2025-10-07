import { createSessionClilent } from "@/lib/appwrite";

export const getCurrent = async () => {
  try {
    const { account } = await createSessionClilent();
  
    return await account.get();
  } catch  {
    return null;
  }
};