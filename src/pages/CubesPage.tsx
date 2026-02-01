import React from "react";

import MainLayout from "../layouts/MainLayout";

const cubes = [
  {
    name: "Circle of Life",
    id: "EMRG",
    img: "https://cards.scryfall.io/art_crop/front/1/f/1faab43d-587d-44f6-9516-c8e3965bbc20.jpg?1743204680",
    description:
      "Every creature has Emerge! This desert cube challenges you to draft your own mana sources while discovering powerful interactions in an environment where sacrificing creatures to cast others is always an option.",
  },
  {
    name: "The Control Cube",
    id: "thecontrolcube",
    img: "https://cards.scryfall.io/art_crop/front/2/2/22b36ad5-bf4d-436a-9c3c-fa4acd0052fe.jpg?1736551138",
    description:
      "A slower-paced environment that rewards careful planning, interaction, and long-game strategies. Perfect for players who love to outthink their opponents.",
  },
  {
    name: "Graham's Mono Red Cube",
    id: "GrahamsMonoRed",
    img: "https://cards.scryfall.io/art_crop/front/4/2/42232ea6-e31d-46a6-9f94-b2ad2416d79b.jpg?1565989372",
    description:
      "Pure mountain aggression! Every card is red, featuring the best aggressive creatures, burn spells, and red's wildest effects.",
  },
  {
    name: "Trading Post Emblem Cube",
    id: "tradingpost",
    img: "https://cards.scryfall.io/art_crop/front/4/2/425b3c5b-de65-46b2-b26d-347cc31beb4c.jpg?1562640901",
    description:
      "A unique cube where every player begins with a Trading Post emblem, enabling artifact-based value engines and creative deck construction.",
  },
  {
    name: "Kuleshov Cube",
    id: "meaning",
    img: "https://cards.scryfall.io/art_crop/front/1/f/1fc2871b-c685-4951-b8e2-7370b9668f7e.jpg?1690002945",
    description:
      "Named after the Kuleshov film editing effect, this medium-power cube explores how cards interact to create meaning. Features enchantment and graveyard synergies across four colors—no red cards!",
  },
  {
    name: "Loam Cube",
    id: "loam",
    img: "https://cards.scryfall.io/art_crop/front/6/2/6200afaf-2720-488a-b760-e4d17d8aea79.jpg?1702416097",
    description:
      "Every player starts with Life from the Loam in their graveyard. Dredge, retrace, delve your way to victory in this graveyard-focused environment.",
  },
  {
    name: "Fifteen Card Highlander",
    id: "fus",
    img: "https://cards.scryfall.io/art_crop/front/9/b/9b8c78c8-b3fa-4a67-bf6c-cf708dedf42e.jpg?1562866376",
    description:
      "What if you opened a booster pack and there was a complete deck inside? Draft two packs of ten cards each, then build a fifteen-card deck. The teeniest, tiniest format there is!",
  },
  {
    name: "The Altered Cube",
    id: "alltheyellowfoods",
    img: "https://cards.scryfall.io/art_crop/front/0/f/0fee7b1f-e300-411a-957d-5253300c36cf.jpg?1562487458",
    description:
      "Reserved for the Top 8! A stunning collection celebrating alter artists from across Magic's community. Each card is hand-altered, showcasing diverse styles and unique brush strokes.",
  },
  {
    name: "Museum of Modern",
    id: "ModernMuseum",
    img: "https://cards.scryfall.io/art_crop/front/3/d/3df8c148-e87d-4043-9d8b-ec72bf8b6d5d.jpg?1562345371",
    description:
      "Step back in time to Modern's golden age (2012-2018). Draft 3 packs of 20 cards with two picks each. Features multiple copies of iconic cards like Path to Exile, Snapcaster Mage, Thoughtseize, Lightning Bolt, and Tarmogoyf.",
  },
  {
    name: "aquaone powered",
    id: "aquaone",
    img: "https://cards.scryfall.io/art_crop/front/c/a/ca66cd86-1574-4e6e-94de-a19d8d26836f.jpg?1561758086",
    description:
      "A fully powered, Strix 10 Vintage cube created in 2005. Combo friendly and biased towards novel interactions, favoring diversity over powermaxed optimization. Heavily signed and altered by original artists, this cube predates MTGO Vintage cube and charts its own path.",
  },
];

const Cubes: React.FC = () => {
  return (
    <MainLayout>
      <div className="container mx-auto flex flex-col items-start gap-5 p-5">
        <h1 className="text-4xl font-bold text-center">
          The Cubes of Connecticube
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {cubes.map((cube) => (
            <div
              key={cube.id}
              className="bg-white shadow-2xl hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] transition-shadow duration-300 overflow-hidden"
            >
              <a
                href={`https://cubecobra.com/cube/overview/${cube.id}`}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={cube.img}
                  alt={cube.name}
                  className="w-full h-48 object-cover"
                />
              </a>
              <div className="p-5">
                <a
                  href={`https://cubecobra.com/cube/overview/${cube.id}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <h2 className="text-xl font-bold text-orange-600 hover:underline">
                    {cube.name}
                  </h2>
                </a>
                <p className="text-sm mt-2 text-gray-700">{cube.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Cubes;
