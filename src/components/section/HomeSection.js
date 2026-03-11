import React from "react";
import { useTranslation } from "react-i18next";
import HomeSectionData from "../data/HomeSectionData";

export default function HomeSection() {
  const { t } = useTranslation();

  const showData = HomeSectionData.map((el, index) => {
    return (
      <div
        key={index}
        className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center border border-[#3896BE]/20 hover:border-[#3896BE]"
      >
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-gradient-to-r from-[#3896BE] to-[#1A4558]">
          <img
            src={el.icon}
            alt={t(el.title)}
            className="w-8 h-8 object-contain"
          />
        </div>
        <div className="text-xl font-semibold text-[#3896BE] mb-2">
          {t(el.title)}
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">{t(el.details)}</p>
      </div>
    );
  });

  return (
    <section className="home-section relative py-[40px] bg-gray-100">
      <div className="container mx-auto px-4 flex flex-col gap-[30px]">
        <div className="flex flex-col items-center justify-center gap-[8px] text-center mb-12">
          <h2 className="text-[35px] font-bold text-[#3896BE]">
            {t("Why Choose Us")}
          </h2>
          <p className="text-lg text-[#404040] mx-auto max-w-[800px]">
            {t(
              "Discover our core strengths in delivering exceptional financial and advisory services tailored to your business needs."
            )}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {showData}
        </div>
      </div>
    </section>
  );
}
