import ProfileLayout from "@/modules/profile/ProfileLayout";
import MyToursPage from "@/modules/profile/tours/MyToursPage";
import AuthGuard from "components/AuthGuard";
import Head from "next/head";

function UserTours() {
  return (
    <>
      <Head>
        <title>تورهای من | تورینو</title>
        <meta name="description" content="مدیریت تورهای من" />
      </Head>
      <AuthGuard>
        <ProfileLayout>
          <MyToursPage />
        </ProfileLayout>
      </AuthGuard>
    </>
  );
}

export default UserTours;