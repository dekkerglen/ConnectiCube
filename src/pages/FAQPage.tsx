import React from "react";

import MainLayout from "../layouts/MainLayout";

const HomePage: React.FC = () => {
  return (
    <MainLayout>
      <div className="container mx-auto flex flex-col items-start gap-5 p-5">
        <h1 className="text-2xl font-bold text-center">
          Where and when is CC?
        </h1>
        <p className="text-lg">
          Connecticube will be held the weekend of February 28th and March 1st,
          2026, in Hartford, CT at{" "}
          <a
            href="https://pack-rat-gaming.com/"
            target="_blank"
            rel="no-referrer noreferrer"
            className="text-orange-600 font-medium hover:underline"
          >
            Pack Rat Gaming
          </a>
          . The first draft of each day starts promptly at 12:00 PM, so please
          arrive 15 minutes early to get settled so you don't miss a single
          pick!
        </p>
        <h1 className="text-2xl font-bold text-center">How do I register?</h1>
        <p className="text-lg">
          Tickets for Connecticube are currently available! You can secure your
          spot by purchasing your ticket{" "}
          <a
            href="https://buy.stripe.com/00w8wP5wc5RF3gAdTHak000"
            target="_blank"
            rel="no-referrer noreferrer"
            className="text-orange-600 font-medium hover:underline"
          >
            here
          </a>
          .
        </p>
        <h1 className="text-2xl font-bold text-center">
          How is the CC Cube tournament structured?
        </h1>
        <p className="text-lg">
          The event features two main event drafts each day. On Sunday evening,
          the weekend culminates in a Top 8 playoff draft running alongside an
          Open Draft for all other participants, ensuring everyone gets to play
          until the very end.
        </p>
        <h1 className="text-2xl font-bold text-center">
          What is the prize structure?
        </h1>
        <p className="text-lg">
          Victory deserves recognition! For every pod you 3-0, you will receive
          a custom Connecticut commemorative pin to mark your win. Additionally,
          our grand champion will receive a special trophy and the bragging
          rights of being the inaugural Connecticube victor.
        </p>
        <h1 className="text-2xl font-bold text-center">
          Which Cubes will be at CC?
        </h1>
        <p className="text-lg">
          We are hosting a diverse spread of high-quality environments. You can
          find the full list on our{" "}
          <a
            href="/cubes"
            className="text-orange-600 font-medium hover:underline"
          >
            Cubes page
          </a>
          .
        </p>
        <h1 className="text-2xl font-bold text-center">
          Can I bring food, drink, or bags?
        </h1>
        <p className="text-lg">
          You are welcome to bring your own outside food and drink to the venue.
          However, due to space constraints and to keep the aisles clear for
          players, we require that all large bags and bulky items be left in
          your vehicle. Please plan to bring only what you need for the draft
          tables (decks, playmats, and small essentials).
        </p>
        <h1 className="text-2xl font-bold text-center">
          Are tickets refundable?
        </h1>
        <p className="text-lg">
          Tickets are refundable up to 14 days before the event. February 14th,
          2026, is the final day we can process a refund request.
        </p>
        <h1 className="text-2xl font-bold text-center">
          If I have other questions, how do I contact CC?
        </h1>
        <p className="text-lg">
          The best way to reach the team and stay updated is to join our{" "}
          <a
            href="https://discord.gg/483DZYVATr"
            target="_blank"
            rel="no-referrer noreferrer"
            className="text-orange-600 font-medium hover:underline"
          >
            Discord server
          </a>{" "}
          or find us on{" "}
          <a
            href="https://bsky.app/profile/connecticube.bsky.social"
            target="_blank"
            rel="no-referrer noreferrer"
            className="text-orange-600 font-medium hover:underline"
          >
            Blue Sky
          </a>
          .
        </p>
      </div>
    </MainLayout>
  );
};

export default HomePage;
