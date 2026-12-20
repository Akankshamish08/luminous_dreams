import React from 'react';
import { HeroBanner } from '../components/home/HeroBanner';
import { CategoryBanners } from '../components/home/CategoryBanners';
import { BestSellers } from '../components/home/BestSellers';
import { NewArrivals } from '../components/home/NewArrivals';
import { BrandStory } from '../components/home/BrandStory';
import { PromoBanner } from '../components/home/PromoBanner';
import { Testimonials } from '../components/home/Testimonials';
import { Newsletter } from '../components/home/Newsletter';

export const HomePage = () => {
  return (
    <div className="animate-fade-in">
      <HeroBanner />
      <CategoryBanners />
      <BestSellers />
      <PromoBanner />
      <NewArrivals />
      <BrandStory />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

