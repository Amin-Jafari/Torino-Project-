import { useState } from "react";

import Modal from "./Modal";
import Phone from "./Phone";
import Otp from "./Otp";

function LoginModal({ open, onClose }) {
  const [step, setStep] = useState("phone");
  const [mobile, setMobile] = useState("");

  const nextHandler = (mobile) => {

    setMobile(mobile);
    setStep("otp");
  };

  const closeHandler = () => {
    setStep("phone");
    setMobile("");
    onClose();
  };

  const backHandler = () => {
    setStep("phone");
  };

  return (
    <Modal open={open} onClose={closeHandler}>
      {step === "phone" ? (
        <Phone onNext={nextHandler} onClose={closeHandler} />
      ) : (
        <Otp mobile={mobile} onClose={closeHandler} onBack={backHandler} onLogin={closeHandler} />
      )}
    </Modal>
  );
}

export default LoginModal;
