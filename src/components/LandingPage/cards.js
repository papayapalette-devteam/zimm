"use client"

import React from "react";
import { useScrollAnimation } from "../hooks/scroll";

export default function Cards() {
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
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
  style={{ left: "23%", top: "5%", zIndex: 50 }}
>
  <div
    className="rounded-[25px] border border-black bg-[#F7D04F]"
    style={{
      width: "406px",
      height: "290px",
      transform: "rotate(5.462deg)"
    }}
  />
</div>


<div
  ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-left-card opacity-100" : "opacity-0"
  }`}
  style={{
    top: "50%",
    left: "25%", // fixed position, only this part visible
    zIndex: 35,
    overflow: "visible",
  }}
>
  <div
    className="rounded-[27px] border border-black bg-[#451239]"
    style={{
      width: "387px",
      height: "276px",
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
    style={{ fontSize: "21px", letterSpacing: "0.4px",marginTop:"30%" }}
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


<div
  ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
  style={{ left: "20%", top: "35%", zIndex: 20 }}
>
    <img src="/thirdcard.png"  style={{
      width: "389px",
      height: "278px",
      transform: "rotate(-5.982deg)",
    }}>

</img>
 
</div>




      {/* RIGHT CARD */}

      <div
  ref={rightRef}
  className={`absolute ${
    rightVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
  style={{ right: "30%", top: "5%", zIndex: 20 }}
>
  <div
    className="rounded-[25px] border border-black bg-[#26E393]"
    style={{
      width: "315px",
      height: "226px",
    }}
  />
</div>


      <div
      ref={rightRef}
         className={`absolute ${
    rightVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
        style={{ right: "28%", top: "50%", zIndex: 30 }}
      >
        <div
          className="rounded-[25px] border border-black bg-[#F3C5F6]"
          style={{ width: "355px", height: "255px",transform: "rotate(-75.046deg)" }}
        />
      </div>

<div
  ref={rightRef}
  className={`absolute ${
    rightVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
  style={{ right: "25%", top: "35%", zIndex: 10 }}
>
  <div
    className="rounded-[25px] border border-black bg-[#E94628]"
    style={{
      width: "397px",
      height: "284px",
      transform: "rotate(6.729deg)",
    }}
  />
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