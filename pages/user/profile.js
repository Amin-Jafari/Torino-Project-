import ProfilePage from "@/templates/ProfilePage";
import AuthGuard from "components/AuthGuard";
import Head from "next/head";

function Profile() {
  return (
    <>
      <Head>
        <title>پروفایل کاربری | تورینو</title>
        <meta name="description" content="مدیریت اطلاعات کاربری" />
      </Head>
      <AuthGuard>
        <ProfilePage />
      </AuthGuard>
    </>
  );
}

export default Profile;
