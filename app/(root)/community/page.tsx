import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import CommunityCard from "@/components/community/community-card";
import CommunityFeatureCard from "@/components/community/community-feature-card";
import { pagesConfig } from "@/config/pages";
import { communityLinks, communityFeatures, communityContributions } from "@/config/community";

export const metadata: Metadata = {
  title: pagesConfig.community.metadata.title,
  description: pagesConfig.community.metadata.description,
};

export default function CommunityPage() {
  return (
    <PageContainer
      title={pagesConfig.community.title}
      description={pagesConfig.community.description}
    >
      {/* Community Links Section */}
      <div className="w-full">
        <h2 className="text-2xl font-bold mb-6">Connect With Me</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {communityLinks.map((link) => (
            <CommunityCard key={link.title} link={link} />
          ))}
        </div>
      </div>

      {/* Community Features Section */}
      <div className="w-full mt-16">
        <h2 className="text-2xl font-bold mb-6">Why Join The Community</h2>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Being part of our community means gaining access to knowledge, connections, and opportunities that will help you grow both professionally and personally.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {communityFeatures.map((feature, index) => (
            <CommunityFeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </div>

      {/* Ways to Contribute Section */}
      <div className="w-full mt-16">
        <h2 className="text-2xl font-bold mb-6">Ways To Contribute</h2>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Your contributions matter! Here are some meaningful ways you can be part of our community and help others grow.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {communityContributions.map((contribution, index) => (
            <CommunityFeatureCard
              key={index}
              title={contribution.title}
              description={contribution.description}
              icon={contribution.icon}
            />
          ))}
        </div>
      </div>

      {/* Community Stats Section */}
      <div className="w-full mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl border border-border bg-muted/30 text-center">
          <div className="text-4xl font-bold text-primary mb-2">5+</div>
          <p className="text-sm text-muted-foreground">Active Communities</p>
        </div>
        <div className="p-6 rounded-xl border border-border bg-muted/30 text-center">
          <div className="text-4xl font-bold text-primary mb-2">∞</div>
          <p className="text-sm text-muted-foreground">Collaboration Opportunities</p>
        </div>
        <div className="p-6 rounded-xl border border-border bg-muted/30 text-center">
          <div className="text-4xl font-bold text-primary mb-2">24/7</div>
          <p className="text-sm text-muted-foreground">Available to Connect</p>
        </div>
      </div>

      {/* Connect & Collaborate CTA Section */}
      <div className="mt-16 p-8 rounded-2xl bg-muted border border-border">
        <h3 className="text-2xl font-bold mb-4">Connect & Collaborate</h3>
        <p className="text-muted-foreground mb-6">
          I'm always open to connecting with fellow developers, designers, and tech enthusiasts.
          Whether you want to discuss a project, collaborate on something exciting, explore job opportunities, or just have a
          chat about tech — feel free to reach out through any of the channels above.
        </p>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p className="flex items-center gap-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary" />
            <span><strong className="text-foreground">Interested in collaborating?</strong> Hit me up on GitHub or Discord!</span>
          </p>
          <p className="flex items-center gap-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary" />
            <span><strong className="text-foreground">Want to chat about tech?</strong> Connect with me on Twitter or LinkedIn!</span>
          </p>
          <p className="flex items-center gap-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary" />
            <span><strong className="text-foreground">Have a business proposal?</strong> Send me an email or LinkedIn message!</span>
          </p>
        </div>
        <p className="text-muted-foreground mt-6">
          Let's build something amazing together! 🚀
        </p>
      </div>
    </PageContainer>
  );
}
