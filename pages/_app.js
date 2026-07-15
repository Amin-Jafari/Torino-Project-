import "../styles/globals.css";

import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import { queryClient } from "@/utils/react-query";

import Layout from "../components/layout/Layout";

function MyApp({ Component, pageProps }) {
  return (
    <QueryClientProvider client={queryClient}>
      <Layout>
        <Component {...pageProps} />
      </Layout>

      <Toaster
        position="top-center"
        reverseOrder={false}
      />
    </QueryClientProvider>
  );
}

export default MyApp;