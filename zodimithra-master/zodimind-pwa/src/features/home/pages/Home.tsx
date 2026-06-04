
import React from "react";
import SearchBar from "../components/home/SearchBar";

import ServicesSection from "../components/home/ServicesSection";
import SessionSection from "../components/home/SessionSection";
import AstrologerSection from "../components/home/AstrologerSection";
import ArticlesSection from "../components/home/ArticlesSection";
import Header from "../../../components/common/Header";
import AIinsightCard from "../components/home/AIinsightCard";
import Plans from "../components/home/SubscriptionSection";

const HomePage: React.FC = () => {
  return (
    <>
      <Header />
      <SearchBar />
      <AIinsightCard />
      <ServicesSection />
      <SessionSection />
      <AstrologerSection />
      <Plans/>
      <ArticlesSection />
    </>
  );
};

export default HomePage;
