"use client"

import React from "react";
import { useScrollAnimation } from "../hooks/scroll";

export default function SalesComplex() {
  return (
    <main className="relative  overflow-hidden bg-cream">

      <DesktopLayout />
      <MobileLayout />
    </main>
  );
}



/* Desktop Layout */
function DesktopLayout() {

      const [leftRef, leftVisible] = useScrollAnimation();
  const [rightRef, rightVisible] = useScrollAnimation();

  return (
    <div className="hidden md:block relative min-h-screen w-full overflow-hidden">

      {/* LEFT CARD */}
<div
  ref={leftRef}
  
  className={`absolute ${
    leftVisible ? "animate-slide-in-left-card opacity-100" : "opacity-0"
  }`}
  
  style={{
    top: "20%",
    left: "-370px", // fixed position, only this part visible
    zIndex: 20,
    overflow: "visible",
    
  }}
>
  <div
    className="rounded-[27px] border border-black bg-[#451239]"
    style={{
      width: "510px",
      height: "365px",
      padding: "28px 32px",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      transform: "rotate(-101.26deg)",
    }}
  >
    {/* Rotate content back */}
    <div >
      
<div
  style={{
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    height: "100%",
    gap: "12px",

  }}
>
  <span
    className="font-dm-sans text-white"
    style={{ fontSize: "21px", letterSpacing: "0.4px",marginTop:"45%" }}
  >
    Generate 30+ leads per month
  </span>
</div>

      {/* Progress */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px", marginTop:"20px" }}>
        <div
          style={{
            flex: 1,
            height: "8px",
            borderRadius: "100px",
            background: "rgba(241,241,241,0.3)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "23%",
              height: "100%",
              background: "#fff",
            }}
          />
        </div>

        <span
          className="font-inter font-semibold text-white"
          style={{ fontSize: "17px" }}
        >
          23%
        </span>
      </div>

    </div>
  </div>
</div>

      {/* RIGHT CARD */}
      <div
      ref={rightRef}
         className={`absolute ${
    rightVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
        style={{ right: "-400px", top: "20%", zIndex: 20 }}
      >
        <div
          className="rounded-[25px] border border-black bg-[#F3C5F6]"
          style={{ width: "510px", height: "365px",transform: "rotate(-75.046deg)" }}
        />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex items-center justify-center min-h-screen w-full px-6">

        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "1400px",
            aspectRatio: "1710/940",
          }}
        >

          {/* ARROWS IMAGE */}
          <img
            src="https://cdn.builder.io/api/v1/image/assets/018840b3347a4971a68bacb41c69e51b/89eb413b8303422f9df07ad2c5886a05?format=webp&width=1600"
            alt="workflow arrows"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              pointerEvents: "none",
            }}
          />

          {/* CENTER TEXT */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
              zIndex: 5,
              whiteSpace: "nowrap",
            }}
          >
            <h1
              className="font-garamond text-[#151402]"
              style={{
                fontSize: "clamp(28px,5.5vw,80px)",
                lineHeight: 1.28,
                letterSpacing: "-0.04em",
                fontFamily: "EB Garamond"
              }}
            >
              Sales is complex.
            </h1>

            <p
              className="font-garamond text-[#151402]"
              style={{
                fontSize: "clamp(28px,5.5vw,80px)",
                lineHeight: 1.28,
                letterSpacing: "-0.04em",
                opacity: 0.2,
                fontFamily: "EB Garamond"
              }}
            >
              Playbooks flatten it.
            </p>
          </div>

          <Badge
            text="CUSTOMER JOURNEY"
            bg="#451239"
            textColor="rgba(255,255,255,0.8)"
            style={{ left: "11.5%", top: "21.2%" }}
            large
          />

          <Badge
            text="PRODUCTS"
            bg="#0D633E"
            textColor="rgba(255,255,255,0.8)"
            style={{ left: "12.2%", top: "83.1%" }}
            large
          />

          <Badge
            text="BUYING"
            bg="#F7D04F"
            textColor="#451239"
            style={{ left: "64.8%", top: "18.7%" }}
            large
          />
            <Badge
            text="PARTNERS"
            bg="#26E393"
            textColor="rgba(255,255,255,0.8)"
            style={{ left: "76.8%", top: "26.7%" }}
            medium
          />
            <Badge
            text="PARTNERS"
            bg="#F3C5F6"
            textColor="#451239"
            style={{ left: "80.8%", top: "66.7%" }}
            medium
          />
            <Badge
            text="PRIMARY MARKETS"
            bg="#E94628"
            textColor="rgba(255,255,255,0.8)"
            style={{ left: "44.8%", top: "69.7%" }}
            medium
          />

        </div>
      </div>
    </div>
  );
}

/* Badge */
function Badge({ text, bg, textColor, style, large }) {
  return (
    <div style={{ position: "absolute", ...style, zIndex: 10 }}>
      <div
        style={{
          backgroundColor: bg,
          padding: large ? "10px 18px" : "7px 12px",
        }}
      >
        <span
          style={{
            color: textColor,
            fontSize: large ? "18px" : "16px",
            letterSpacing: "0.03em",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
}

/* Mobile Layout */
function MobileLayout() {
  const badges = [
    { text: "CUSTOMER JOURNEY", bg: "#451239", textColor: "#fff" },
    { text: "BUYING", bg: "#F7D04F", textColor: "#451239" },
    { text: "PARTNERS", bg: "#26E393", textColor: "#fff" },
    { text: "PRODUCTS", bg: "#0D633E", textColor: "#fff" },
  ];

  return (
    <div className="md:hidden flex flex-col items-center justify-center min-h-screen px-6 gap-8">

      <div className="flex flex-wrap gap-2 justify-center">
        {badges.map((b, i) => (
          <div
            key={i}
            style={{
              backgroundColor: b.bg,
              padding: "7px 12px",
            }}
          >
            <span
              style={{
                color: b.textColor,
                fontSize: "13px",
              }}
            >
              {b.text}
            </span>
          </div>
        ))}
      </div>

      <div className="text-center">
        <p style={{ fontSize: "36px" }}>Sales is complex.</p>
        <p style={{ fontSize: "36px", opacity: 0.2 }}>
          Playbooks flatten it.
        </p>
      </div>

    </div>
  );
}