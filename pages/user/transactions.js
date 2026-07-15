import ProfileLayout from "@/modules/profile/ProfileLayout";
import TransactionsPage from "@/modules/profile/transactions/TransactionsPage";
import AuthGuard from "components/AuthGuard";
import Head from "next/head";

function UserTransactions() {
  return (
    <>
      <Head>
        <title>تراکنش ها | تورینو</title>
        <meta name="description" content="مدیریت تراکنش ها" />
      </Head>
      <AuthGuard>
        <ProfileLayout>
          <TransactionsPage />
        </ProfileLayout>
      </AuthGuard>
    </>
  );
}

export default UserTransactions;