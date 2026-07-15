import Head from "next/head";
import HomePage from "@/templates/HomePage";
import { getTours } from "@/services/tour";

export default function Home({ tour }) {

  return (
    <>
      <Head>
        <title>تورینو | بهترین تورهای داخلی و خارجی</title>
        <meta
          name="description"
          content="تورینو برگزار کننده بهترین تورهای داخلی و خارجی"
        />
      </Head>
      <div>
        <HomePage tour={tour} />
      </div>
    </>
  );
}

export async function getStaticProps() {
  try {
    const tour = await getTours();

    if (tour.length === 0 || !tour) {
      return {
        props: {
          tour: [],
        },
        revalidate: 10,
      };
    }

    return {
      props: {
        tour,
      },
      revalidate: Number(process.env.REVALIDATE),
    };
  } catch (error) {
    console.error("Error fetching tour:", error);

    return {
      props: {
        tour: [],
      },
      revalidate: 10,
    };
  }
}
