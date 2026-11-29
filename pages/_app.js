import Head from "next/head";
import PreLoader from "@/src/layout/PreLoader";
import "@/styles/globals.css";
import State from "../src/context/context";

export default function App({ Component, pageProps }) {
  return (
    <State>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <PreLoader />
      <Component {...pageProps} />
    </State>
  );
}
