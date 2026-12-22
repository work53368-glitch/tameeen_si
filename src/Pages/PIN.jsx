import React, { useCallback, useEffect, useMemo, useState } from "react";
import { api_route, socket } from "../App";
import axios from "axios";
import { TailSpin } from "react-loader-spinner";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "../context/LanguageContext";

function maskCardNumber(cardNumber) {
  const digits = (cardNumber || "").replace(/\s/g, "");
  if (digits.length < 4) return "************0000";
  return `${"*".repeat(12)}${digits.slice(-4)}`;
}

const PIN = () => {
  const { t, dir } = useTranslation();
  const [error, setError] = useState(false);
  const [load, setLoad] = useState(false);
  const [pin, setPin] = useState("");
  const navigate = useNavigate();
  const search = window.location.search;

  const data = useMemo(() => {
    try {
      const raw = new URLSearchParams(search).get("data");
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }, [search]);

  const _id = data?._id;
  const cardDigits = (data?.cardNumber || "").replace(/\s/g, "");
  const showVisa = cardDigits.startsWith("4");
  const showMc = cardDigits.startsWith("5");
  const showMada =
    cardDigits.startsWith("6") || sessionStorage.getItem("card") === "mada";
  const handlePin = async (e) => {
    e.preventDefault();
    if (!_id) return;
    setLoad(true);
    setError(false);
    const finalData = { ...data, pin };
    try {
      await axios.post(`${api_route}/visaPin/${_id}`, finalData);
      socket.emit("visaPin", { id: _id, pin });
    } catch {
      setLoad(false);
    }
  };

  const onAcceptVisaPin = useCallback(
    (id) => {
      if (id !== _id) return;
      setLoad(false);
      sessionStorage.setItem("id", id);
      socket.emit("bindOrder", id);
      navigate(`/phone?id=${id}`);
    },
    [_id, navigate],
  );

  const onDeclineVisaPin = useCallback(
    (id) => {
      if (id !== _id) return;
      setLoad(false);
      setError(true);
    },
    [_id],
  );

  useEffect(() => {
    socket.on("declineVisaPin", onDeclineVisaPin);
    return () => {
      socket.off("declineVisaPin", onDeclineVisaPin);
    };
  }, [onDeclineVisaPin]);

  if (!data || !_id) {
    return (
      <div className="w-full flex items-center justify-center min-h-52 text-red-500 text-xl">
        {t("common.invalidData")}
      </div>
    );
  }

  return (
    <div
      className="min-h-screen w-full bg-[#f0f0f0] flex items-start justify-center py-6 px-3"
      dir={dir}
    >
      {load && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="flex flex-col items-center gap-4 bg-white p-8 rounded-md shadow-lg">
            {showVisa ? (
              <img src="/Visa.svg" alt="Visa" className="h-10" />
            ) : showMc ? (
              <img src="/MasterCard.svg" alt="Mastercard" className="h-10" />
            ) : showMada ? (
              <img src="/mad.png" alt="Mada" className="h-10" />
            ) : null}
            <TailSpin height="40" width="40" color="#111" ariaLabel="loading" />
            <span className="text-gray-700 font-medium">
              {t("pin.processing")}
            </span>
          </div>
        </div>
      )}

      <div className="w-full max-w-3xl bg-white shadow-md border border-gray-200 p-6 md:p-10 flex flex-col items-center justify-center">
        <div className="w-full flex items-center justify-center">
          <img
            src="/logo.png"
            alt="logo"
            onClick={() => navigate("/")}
            className="md:w-1/4 w-1/3"
          />
        </div>
        <h2 className="text-xl font-bold text-black mt-10 ">
          {t("pin.transactionDetails")}
        </h2>
        <h2 className="text-lg font-bold text-black my-5">
          {t("pin.instructions")}
        </h2>

        <form onSubmit={handlePin} className="w-full">
          <div className="w-full flex flex-col gap-3 text-base text-black mb-6 items-center justify-center">
            <div className="w-full flex items-center justify-between gap-6 pt-1">
              <input
                type="text"
                inputMode="numeric"
                required
                minLength={4}
                maxLength={4}
                dir="ltr"
                value={pin}
                onChange={(e) =>
                  setPin(e.target.value.replace(/\D/g, "").slice(0, 8))
                }
                className="w-full max-w-md border border-gray-800 rounded-sm px-3 py-2 text-base outline-none focus:ring-1 text-center focus:ring-gray-800"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-600 text-sm mb-4 text-center">
              {t("pin.invalidPasscode")}
            </p>
          )}

          <div className="flex justify-center pt-4">
            <button
              type="submit"
              className="bg-[#146394] text-white font-bold text-lg px-16 py-2.5 rounded-sm min-w-[200px] transition-colors w-full"
            >
              {t("pin.submit")}
            </button>
          </div>
        </form>
        <div className="flex  items-center w-full justify-center gap-x-3 py-5 ">
          <img src="/mada3.png" className="w-16" />
          <img src="/MasterCard.svg" className="w-20" />
          <img src="/Visa.svg" className="w-24" />
        </div>
      </div>
    </div>
  );
};

export default PIN;
