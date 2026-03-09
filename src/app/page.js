import Header from "@/components/Layout/Header";

import Footer from "@/components/Layout/Footer";
import HeroSection from "@/components/LandingPage/make_wining";
import SalesComplex from "@/components/LandingPage/sales_comples";
import ExecutionBreaks from "@/components/LandingPage/execution_breaks";
import ExecutionBreaks1 from "@/components/LandingPage/execution_breaks1";
import ExecutionBreaks2 from "@/components/LandingPage/execution_breaks2";
import Cards from "@/components/LandingPage/cards";
import MergeCards from "@/components/LandingPage/merge_card";


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-theme text-theme">
       <main className="zime-grid-bg w-full min-h-screen bg-theme">
      <Header/>
    <HeroSection/>
    <SalesComplex/>
    <ExecutionBreaks/>
    <ExecutionBreaks1/>
    <ExecutionBreaks2/>
    <Cards/>
    <MergeCards/>
      {/* <Footer/> */}
    </main>
    </div>
  );
}
