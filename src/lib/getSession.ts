import { cookies } from "next/headers";
import { scalekit } from "./scalekit";

export async function getSession() {
  const cookieStore = cookies();
  const token = (await cookieStore).get("access_token")?.value;
  //console.log(token);
  if (!token) return null;

  try {
    const result: any = await scalekit.validateToken(token);
    //console.log(result);
    const user = await scalekit.user.getUser(result.sub);
    return user;
  } catch (err) {
    console.error(err);
    return null;
  }
}
