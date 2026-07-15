import TourDetailPage from "@/templates/TourDetailPage";
import ServerError from "components/ServerError";
import { getTours, getToursById } from "services/tour";

function Details({ tourDetail, error }) {
  if (error) {
    return <ServerError />;
  }

  if (!tourDetail || !tourDetail.id) {
    return <ServerError />;
  }

  return     <TourDetailPage tourDetail={tourDetail} />

 
}

export default Details;

export async function getStaticPaths() {
  try {
    const tours = await getTours();

    if (!tours || tours.length === 0) {
      return {
        paths: [],
        fallback: true,
      };
    }

    const paths = tours.map((tour) => ({ params: { id: tour.id.toString() } }));

    return {
      paths,
      fallback: true,
    };
  } catch (err) {
    console.error("Error in getStaticPaths:", err);
    return {
      paths: [],
      fallback: true,
    };
  }
}

export async function getStaticProps(context) {
  const { params } = context;
  try {
    const tourDetail = await getToursById(params.id);

    if (!tourDetail.id || !tourDetail) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        tourDetail,
      },
      revalidate: Number(process.env.REVALIDATE),
    };
  } catch (error) {
    console.error("Error fetching tour details:", error);
    return {
      props: {
        tourDetail: null,
        error: true,
      },
      revalidate: 10,
    };
  }
}
