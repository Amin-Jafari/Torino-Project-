import PaymentPage from "@/modules/payment/PaymentPage";
import AuthGuard from "components/AuthGuard";

function Payment() {
  return (
    <AuthGuard>
      <PaymentPage />
    </AuthGuard>
  );
}

export default Payment;
