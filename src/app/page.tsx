import HomeClient from "@/components/HomeClient";
import { getSession } from "@/lib/getSession";
import React from "react";

async function Home() {
  const session = await getSession();
  console.log(session);
  return (
    <>
      <HomeClient email={session?.user?.email!} />
    </>
  );
}

export default Home;
