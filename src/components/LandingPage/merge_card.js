
"use client"
import { useEffect, useState } from "react";
import { useScrollAnimation } from "../hooks/scroll";

const DESIGN_W = 620;
const DESIGN_H = 870;

const CARD_SHADOW =
  "26px 60px 39px rgba(0,0,0,0.05), 12px 27px 29px rgba(0,0,0,0.09), 3px 7px 16px rgba(0,0,0,0.10)";

export default function MergeCards() {
  const [scale, setScale] = useState(1);

      const [leftRef, leftVisible] = useScrollAnimation();
    const [rightRef, rightVisible] = useScrollAnimation();

  useEffect(() => {
    function updateScale() {
      const sw = (window.innerWidth * 0.9) / DESIGN_W;
      const sh = (window.innerHeight * 0.95) / DESIGN_H;
      setScale(Math.min(1, sw, sh));
    }
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  const scaledW = DESIGN_W * scale;
  const scaledH = DESIGN_H * scale;

  return (
    <div
      className="min-h-screen relative overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: "#F8F5EE" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.5, zIndex: 0 }}
      >
        {Array.from({ length: 22 }, (_, i) => (
          <div
            key={i}
            className="absolute left-0 right-0"
            style={{
              top: (i + 1) * 48,
              height: 1,
              backgroundColor: "#FAE1A3",
            }}
          />
        ))}
      </div>

      <div
        className="absolute pointer-events-none"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 19.2,
          width: 31 * (15.6 + 19.2) - 19.2,
          justifyContent: "center",
          top: "42%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 0,
        }}
      >
        {Array.from({ length: 310 }, (_, i) => (
          <div
            key={i}
            style={{
              width: 15.6,
              height: 15.6,
              backgroundColor: "#E9DFC9",
              flexShrink: 0,
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: "relative",
          width: scaledW,
          height: scaledH,
          flexShrink: 0,
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: DESIGN_W,
            height: DESIGN_H,
            position: "absolute",
            top: 0,
            left: 0,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <div
  ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
            style={{
              position: "absolute",
              left: 0,
              top: 56,
              width: 406,
              height: 291,
              backgroundColor: "#F7D04F",
              borderRadius: 18.975,
              transform: "rotate(73deg)",
              boxShadow: CARD_SHADOW,
              zIndex: 1,
            }}
          />

          <div
            ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
            style={{
              position: "absolute",
              left: 323,
              top: 0,
              width: 316,
              height: 226,
              backgroundColor: "#26E393",
              borderRadius: 14.754,
              transform: "rotate(89.831deg)",
              boxShadow: CARD_SHADOW,
              zIndex: 2,
            }}
          />

          <div
            ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
            style={{
              position: "absolute",
              left: 98,
              top: 141,
              width: 387,
              height: 277,
              backgroundColor: "#451239",
              borderRadius: 18.076,
              transform: "rotate(-101.26deg)",
              boxShadow: CARD_SHADOW,
              zIndex: 3,
              overflow: "hidden",
              padding: 19,
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: 11,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 5.7 }}>
              <div
                ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
                style={{
                  backgroundColor: "#F53535",
                  borderRadius: 4.75,
                  padding: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="21" height="21" viewBox="0 0 21 21" fill="none">
                  <path
                    d="M8.43344 5.22535L16.563 8.69868C16.9677 8.87459 16.9236 9.48685 16.4955 9.57209L12.4046 10.3941C11.9329 10.488 11.6351 10.9622 11.7261 11.4571L12.272 14.3885C12.3355 14.7455 12.0074 15.0296 11.6854 14.89L3.55582 11.4167C3.15116 11.2408 3.19523 10.6285 3.62333 10.5433L7.71426 9.7212C8.18589 9.6273 8.48374 9.1531 8.39276 8.65825L7.84682 5.72687C7.77748 5.37859 8.1129 5.09304 8.43344 5.22535Z"
                    fill="white"
                  />
                </svg>
              </div>

              <span
                style={{
                  color: "#fff",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14.79,
                  letterSpacing: 0.296,
                  flex: 1,
                  lineHeight: 1.3,
                }}
              >
                Generate 30+ leads per month
              </span>
            </div>
          </div>

          <div
            ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
            style={{
              position: "absolute",
              left: 286,
              top: 214,
              width: 355,
              height: 254,
              backgroundColor: "#F3C5F6",
              borderRadius: 16.593,
              transform: "rotate(-75.046deg)",
              boxShadow: CARD_SHADOW,
              zIndex: 4,
            }}
          />

          <div
            ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
            style={{
              position: "absolute",
              left: 23,
              top: 243,
              width: 390,
              height: 279,
              backgroundColor: "#2F61F8",
              borderRadius: 18.202,
              transform: "rotate(62.356deg)",
              boxShadow: CARD_SHADOW,
              zIndex: 5,
              overflow: "hidden",
            }}
          />

          <div
            ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
            style={{
              position: "absolute",
              left: 235,
              top: 298,
              width: 397,
              height: 284,
              backgroundColor: "#E94628",
              borderRadius: 18.544,
              transform: "rotate(109.327deg)",
              boxShadow: CARD_SHADOW,
              zIndex: 6,
            }}
          />

          <div
            ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
            style={{
              position: "absolute",
              left: 112,
              top: 339,
              width: 449,
              height: 531,
              backgroundColor: "#E94628",
              zIndex: 7,
            }}
          />

          <div
            ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
            style={{
              position: "absolute",
              left: 134,
              top: 360,
              width: 406,
              height: 488,
              backgroundColor: "#963426",
              zIndex: 8,
            }}
          />

          <div
            ref={leftRef}
  className={`absolute ${
    leftVisible ? "animate-slide-in-right-card opacity-100" : "opacity-0"
  }`}
            style={{
              position: "absolute",
              left: 158,
              top: 384,
              width: 358,
              height: 440,
              backgroundColor: "#862F22",
              zIndex: 9,
            }}
          />
        </div>
      </div>
    </div>
  );
}