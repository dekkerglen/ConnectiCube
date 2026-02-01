import React from "react";

import MainLayout from "../layouts/MainLayout";

const HomePage: React.FC = () => {
  return (
    <MainLayout>
      <div className="container mx-auto flex flex-col items-start gap-5 p-5">
        <h1 className="text-4xl font-bold text-center">
          Welcome to Connecticube!
        </h1>
        <p className="text-lg">
          Join us in Hartford at{" "}
          <a
            href="https://pack-rat-gaming.com/"
            target="_blank"
            rel="no-referrer noreferrer"
            className="text-orange-600 font-medium hover:underline"
          >
            Pack Rat Gaming
          </a>{" "}
          on February 28th and March 1st, 2026, for a premier weekend of
          drafting and community!
        </p>
        <p className="text-lg">
          Connecticube is an annual two-day Magic: The Gathering Cube tournament
          featuring over 10 unique, expertly curated Cubes sourced from local
          designers and creators across the country. We utilize the{" "}
          <a
            target="_blank"
            rel="no-referrer noreferrer"
            className="text-orange-600 font-medium hover:underline"
            href="https://hedron.network/"
          >
            Hedron Network
          </a>{" "}
          to allow competitors to submit ranked-choice votes for the Cubes they
          want to play each round. Our goal is to optimize the experience for
          every player, pairing you into pods where you can face off against a
          diverse field of competitors in the formats you love most.
        </p>
        <p className="text-lg">
          We are thrilled to gather the community in the heart of Connecticut
          this winter to showcase one of the most refined and innovative spreads
          of Cubes ever assembled. Whether you're a seasoned drafter or looking
          to experience "the best way to play Magic" for the first time, we
          can't wait to see you there.
        </p>
        <p className="text-lg">
          Don't miss an update—follow us on{" "}
          <a
            target="_blank"
            rel="no-referrer noreferrer"
            className="text-orange-600 font-medium hover:underline"
            href="https://bsky.app/profile/connecticube.bsky.social"
          >
            Blue Sky
          </a>{" "}
          and join{" "}
          <a
            target="_blank"
            rel="no-referrer noreferrer"
            className="text-orange-600 font-medium hover:underline"
            href="https://discord.gg/483DZYVATr"
          >
            our Discord
          </a>{" "}
          to stay connected.
        </p>
      </div>
    </MainLayout>
  );
};

export default HomePage;
