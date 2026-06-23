export const database = {
  heroes: [
    {
      id: 1,
      name: "Spider-Man",
      power: "Super-Human Strength and Spider Abilities",
    },
    {
      id: 2,
      name: "Batman",
      power: "Elite-Human Strength and Super Smart",
    },
    {
      id: 3,
      name: "SuperMan",
      power: "Kryptonian",
    },
  ],
  villains: [
    {
      id: 1,
      name: "Skeletor",
      power: "Ugliness",
    },
    {
      id: 2,
      name: "Red Skull",
      power: "Super Ugliness",
    },
    {
      id: 3,
      name: "Dr. Doom",
      power: "Hyper Intellect, Magic, and Bad Assery",
    },
  ],
};
//Writing a function to export a copy of the heroes data.
export const getHeroes = () => {
  return structuredClone(database.heroes);
};
//Writing a function to export a copy of the villians data.
export const getVillains = () => {
  return structuredClone(database.villains);
};
